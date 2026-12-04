/* Writes the brand files the site serves from public/:
     public/brand/g.svg       the mark with its ghost grid (CSS mask for the cropped patterns)
     public/brand/g-arc.svg   the same with the one light arc around it (hero)
     public/brand/mark.svg    the mark alone, dots enlarged for small sizes (logo)
   Run after changing src/site/mark.ts: node scripts/brand.mjs

   public/fonts/*.woff2 are not made here: Space Grotesk, Inter and JetBrains
   Mono (OFL) cut down with fontTools to Latin plus Turkish and to the weights
   the page uses (500-700, 400-600, 400-500). About 76 KB for all six files. */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { markSvg } from '../src/site/mark.ts';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const pub = path.join(root, 'public');
fs.mkdirSync(path.join(pub, 'brand'), { recursive: true });
fs.writeFileSync(path.join(pub, 'brand/g.svg'), markSvg({ ghost: true }));
fs.writeFileSync(path.join(pub, 'brand/g-arc.svg'), markSvg({ ghost: true, arc: true }));
fs.writeFileSync(path.join(pub, 'brand/mark.svg'), markSvg({ ghost: false, fill: '#e5532d', boost: 1.45 }));

console.log('brand files written');
