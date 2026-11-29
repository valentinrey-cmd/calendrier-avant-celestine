// Fabrique 2026/media/puzzle/formulaire-accusation.webp à partir de formulaire.html (voir LISEZMOI.md).
// Usage : node fabrique.mjs [chemin de Chrome]   (il faut puppeteer-core installé à côté, hors dépôt)
import puppeteer from 'puppeteer-core';
import { fileURLToPath } from 'url';
import path from 'path';

const ici = path.dirname(fileURLToPath(import.meta.url));
const sortie = path.join(ici, '../../2026/media/puzzle/formulaire-accusation.webp');
const b = await puppeteer.launch({ executablePath: process.argv[2] || '/usr/bin/google-chrome', args: ['--no-sandbox'] });
const p = await b.newPage();
await p.setViewport({ width: 1200, height: 1800, deviceScaleFactor: 1 });
await p.goto('file://' + path.join(ici, 'formulaire.html'), { waitUntil: 'load' });
await p.evaluate(() => document.fonts.ready);
await p.screenshot({ path: sortie, type: 'webp', quality: 88 });
await b.close();
console.log('écrit :', sortie);
