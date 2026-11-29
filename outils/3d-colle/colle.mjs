// Ajoute la trace de colle de Noémie sur une griffe du cœur 3D (2026/3d/coeur-colle.glb) : quelques gouttes translucides et
// brillantes, aplaties, au pied de la griffe arrière droite, avec une petite coulure. Relançable : l'ancienne colle
// (nœud « colle ») est retirée avant d'ajouter la nouvelle. Usage : node colle.mjs (gltf-transform installé, hors dépôt).
import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { fileURLToPath } from 'url';
import path from 'path';

const f = path.join(path.dirname(fileURLToPath(import.meta.url)), '../../2026/3d/coeur-colle.glb');
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS);
const doc = await io.read(f);
const root = doc.getRoot(),
  scene = root.listScenes()[0],
  buf = root.listBuffers()[0];
for (const n of root.listNodes()) if (n.getName() == 'colle') {
  const m = n.getMesh();
  n.dispose();
  if (m) m.listPrimitives().forEach(p => p.listAttributes().concat(p.getIndices() || []).forEach(a => a.dispose())), m.dispose();
}
for (const m of root.listMaterials()) if (m.getName() == 'colle') m.dispose();

// une goutte = demi-sphère un peu écrasée
const goutte = (cx, cy, cz, r, ky, pos, nor, idx) => {
  const N = 14, M = 8, o = pos.length / 3;
  for (let j = 0; j <= M; j++) {
    const v = (j / M) * (Math.PI / 2), y = Math.sin(v), rr = Math.cos(v);
    for (let i = 0; i <= N; i++) {
      const u = (i / N) * Math.PI * 2, x = rr * Math.cos(u), z = rr * Math.sin(u);
      pos.push(cx + x * r, cy + y * r * ky - r * 0.15, cz + z * r);
      const l = Math.hypot(x, y / ky, z);
      nor.push(x / l, y / ky / l, z / l);
    }
  }
  for (let j = 0; j < M; j++)
    for (let i = 0; i < N; i++) {
      const a = o + j * (N + 1) + i, b = a + N + 1;
      idx.push(a, b, a + 1, a + 1, b, b + 1);
    }
};
const pos = [], nor = [], idx = [];
// posées sur la pierre, au pied de la griffe arrière droite (surface du cœur à y ≈ 0,06–0,067), et une coulure sur la griffe
[
  [0.118, 0.068, -0.128, 0.032, 0.3],
  [0.098, 0.064, -0.118, 0.027, 0.3],
  [0.086, 0.067, -0.1, 0.022, 0.3],
  [0.07, 0.063, -0.112, 0.018, 0.3],
  [0.104, 0.064, -0.142, 0.02, 0.32],
  [0.133, 0.047, -0.127, 0.011, 1.3],
  [0.136, 0.031, -0.129, 0.009, 1.4]
].forEach(([x, y, z, r, k]) => goutte(x, y, z, r, k, pos, nor, idx));

const mat = doc
  .createMaterial('colle')
  .setBaseColorFactor([0.97, 0.98, 1, 0.72])
  .setAlphaMode('BLEND')
  .setMetallicFactor(0)
  .setRoughnessFactor(0.02)
  .setEmissiveFactor([0.12, 0.12, 0.13])
  .setDoubleSided(true);
const prim = doc
  .createPrimitive()
  .setMaterial(mat)
  .setAttribute('POSITION', doc.createAccessor().setType('VEC3').setArray(new Float32Array(pos)).setBuffer(buf))
  .setAttribute('NORMAL', doc.createAccessor().setType('VEC3').setArray(new Float32Array(nor)).setBuffer(buf))
  .setIndices(doc.createAccessor().setType('SCALAR').setArray(new Uint16Array(idx)).setBuffer(buf));
scene.addChild(doc.createNode('colle').setMesh(doc.createMesh('colle').addPrimitive(prim)));
await io.write(f, doc);
console.log('colle ajoutée :', f);
