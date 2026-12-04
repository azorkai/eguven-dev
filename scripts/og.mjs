/* Share images, one per page: public/og/<name>.png, 1200 x 630.
   The text comes from the built server bundle (ogCards() in src/site/seo.ts),
   so run it after `npm run build`:  node scripts/og.mjs
   It draws each card as a small HTML page and screenshots it with headless
   Chrome or Chromium (CHROME=<path> to choose one). The PNGs are committed;
   the Docker build does not make them. */
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { markSvg } from '../src/site/mark.ts';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const out = path.join(root, 'public/og');
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'og-'));
fs.mkdirSync(out, { recursive: true });

const ssr = await import(pathToFileURL(path.join(root, 'dist-server/entry-server.js')).href);
const cards = ssr.ogCards();

const candidates = [
    process.env.CHROME,
    'C:/Program Files/Google/Chrome/Application/chrome.exe',
    'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
    '/usr/bin/chromium',
    '/usr/bin/google-chrome',
].filter(Boolean);
const chrome = candidates.find((c) => fs.existsSync(c));
if (!chrome) throw new Error('No Chrome found; set CHROME=<path>');

const font = (f) => `data:font/woff2;base64,${fs.readFileSync(path.join(root, 'public/fonts', f)).toString('base64')}`;
const css = `
@font-face{font-family:SG;font-weight:500 700;src:url(${font('space-grotesk-latin.woff2')})}
@font-face{font-family:SG;font-weight:500 700;src:url(${font('space-grotesk-ext.woff2')});unicode-range:U+011E-011F,U+0130,U+015E-015F}
@font-face{font-family:IN;font-weight:400 600;src:url(${font('inter-latin.woff2')})}
@font-face{font-family:IN;font-weight:400 600;src:url(${font('inter-ext.woff2')});unicode-range:U+011E-011F,U+0130,U+015E-015F}
@font-face{font-family:JB;font-weight:400 500;src:url(${font('jetbrains-mono-latin.woff2')})}
@font-face{font-family:JB;font-weight:400 500;src:url(${font('jetbrains-mono-ext.woff2')});unicode-range:U+011E-011F,U+0130,U+015E-015F}
*{box-sizing:border-box;margin:0;padding:0}
html,body{width:1200px;height:630px;overflow:hidden;background:#0b0b0c}
body{position:relative;font-family:IN,sans-serif;color:#fbfbfa;-webkit-font-smoothing:antialiased}
.g{position:absolute;left:690px;top:-200px;width:760px;height:760px}
.g svg{width:100%;height:100%}
.lk{position:absolute;left:72px;top:60px;display:flex;align-items:center;gap:16px}
.lk svg{width:44px;height:44px}
.lk span{font-family:JB;font-weight:500;font-size:19px;letter-spacing:.2em}
.eb{position:absolute;left:72px;top:176px;display:flex;align-items:center;gap:14px;font-family:JB;font-weight:500;font-size:19px;letter-spacing:.16em;color:#ef6a45;text-transform:uppercase;max-width:640px}
.eb i{width:12px;height:12px;background:#e5532d;flex:none}
h1{position:absolute;left:72px;top:222px;width:680px;font-family:SG;font-weight:700;letter-spacing:-.035em;line-height:1.04;color:#fbfbfa}
.ft{position:absolute;left:72px;right:72px;bottom:58px;display:flex;align-items:flex-end;justify-content:space-between;gap:40px}
.big{font-family:SG;font-weight:700;font-size:76px;letter-spacing:-.045em;line-height:.9;color:#e5532d}
.big small{font-size:26px;letter-spacing:-.01em;color:#a3a3a8;margin-left:12px}
.note{font-size:24px;color:#a3a3a8;margin-top:12px}
.url{font-family:JB;font-weight:500;font-size:19px;letter-spacing:.14em;color:#a3a3a8}
`;
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
const G = markSvg({ ghost: true, arc: true, fill: '#e5532d', ghostOpacity: 0.2 });
const M = markSvg({ ghost: false, fill: '#e5532d', boost: 1.45 });

for (const c of cards) {
    const len = c.title.length;
    const size = len > 74 ? 50 : len > 58 ? 56 : len > 30 ? 62 : 92;
    const html = `<!doctype html><html lang="${c.lang}"><head><meta charset="utf-8"><style>${css}</style></head><body>
<div class="g">${G}</div>
<div class="lk">${M}<span>GÜVEN YAZILIM</span></div>
<div class="eb"><i></i>${esc(c.eyebrow.toLocaleUpperCase(c.lang === 'tr' ? 'tr-TR' : 'en-US'))}</div>
<h1 style="font-size:${size}px">${esc(c.title)}</h1>
<div class="ft"><div>${c.big ? `<div class="big">${esc(c.big)}<small>${esc(c.bigUnit || '')}</small></div>` : ''}<div class="note">${esc(c.note)}</div></div><div class="url">EGUVEN.DEV</div></div>
</body></html>`;
    const file = path.join(tmp, `${c.name}.html`);
    fs.writeFileSync(file, html);
    const png = path.join(out, `${c.name}.png`);
    execFileSync(chrome, [
        '--headless=new', '--disable-gpu', '--no-sandbox', '--hide-scrollbars', '--force-device-scale-factor=1',
        '--window-size=1200,630', '--virtual-time-budget=3000', `--user-data-dir=${path.join(tmp, 'profile')}`,
        `--screenshot=${png}`, pathToFileURL(file).href,
    ], { stdio: 'ignore', windowsHide: true });
    console.log(c.name, fs.statSync(png).size);
}
fs.rmSync(tmp, { recursive: true, force: true });
