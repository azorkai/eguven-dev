/* ---------------------------------------------------------------------------
 *  PAGES: SERVER-SIDE RENDERED
 *
 *  Every page is rendered with React on the server (src/entry-server.tsx, built
 *  into dist-server/) and written into the first HTML together with its head:
 *  title, description, canonical, hreflang, Open Graph and JSON-LD. Googlebot
 *  and AI crawlers that never run JavaScript (GPTBot, ClaudeBot, PerplexityBot)
 *  read the full text. The browser then hydrates the same markup.
 *
 *  The pages only change on deploy, so each address is rendered once and kept.
 * ------------------------------------------------------------------------- */
import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath, pathToFileURL } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DIST = path.join(__dirname, '../dist');
const ssr = await import(pathToFileURL(path.join(__dirname, '../dist-server/entry-server.js')).href);

/* Read once. The file only changes on deploy, and a deploy restarts this. */
const shell = fs.readFileSync(path.join(DIST, 'index.html'), 'utf8');

/* The day of the build, for sitemap lastmod. */
const BUILT = fs.statSync(path.join(DIST, 'index.html')).mtime.toISOString().slice(0, 10);

const escapeAttr = (value) => String(value).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');

function renderPage(pathname) {
    const r = ssr.render(pathname);
    const html = shell
        .replace(/<html lang="[^"]*"/, `<html lang="${r.lang}"`)
        .replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeAttr(r.title)}</title>`)
        .replace(/<meta name="description"[\s\S]*?\/>/, `<meta name="description" content="${escapeAttr(r.description)}" />`)
        .replace('</head>', `  ${r.headTags.join('\n  ')}\n</head>`)
        .replace('<div id="root"></div>', `<div id="root">${r.html}</div>`);
    return { status: r.status, html };
}

const cache = new Map();
/* Warm the cache with every real page, so the first visitor (or crawler) of
   each address gets it straight from memory, and a broken page fails at start. */
for (const p of ssr.PATHS) cache.set(p, renderPage(p));

export function mountPages(app) {
    /* Built from the page data, so they list exactly the pages that exist.
       Registered before the static files on purpose. */
    app.get('/sitemap.xml', (req, res) => {
        res.type('application/xml').send(ssr.sitemapXml(BUILT));
    });

    app.get('/llms.txt', (req, res) => {
        res.type('text/plain; charset=utf-8').send(ssr.llmsTxt());
    });

    /* Hashed build assets never change under the same name. */
    app.use('/assets', express.static(path.join(DIST, 'assets'), { immutable: true, maxAge: '1y', index: false }));

    /* Fonts, brand files, product shots and share images keep their names
       between deploys but rarely change: cache them, revalidate after. */
    for (const dir of ['fonts', 'brand', 'media']) {
        app.use('/' + dir, express.static(path.join(DIST, dir), { maxAge: '30d', index: false }));
    }
    app.use('/og', express.static(path.join(DIST, 'og'), { maxAge: '1d', index: false }));

    /* Serve the built assets, but never index.html: every page goes through the
       renderer below. */
    app.use(express.static(DIST, { index: false }));

    const send = (req, res) => {
        let page = cache.get(req.path);
        if (!page) {
            page = renderPage(req.path);
            /* Unknown addresses are not cached: anyone can make up infinitely many. */
        }
        res.status(page.status).type('html').send(page.html);
    };

    /* Both, deliberately. In Express 5 `/*splat` requires at least one segment,
       so it does not match the bare root. */
    app.get('/', send);
    app.get('/*splat', send);
}
