
import express from 'express';
import cors from 'cors';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import contactRoutes from './routes/contact.js';
import legalRoutes from './routes/legal.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.join(__dirname, '.env') });

const app = express();
const PORT = process.env.PORT || 5000;

/* One hop, and it is Traefik on the same host. Without this every request
   reads as coming from the proxy, which would put the whole internet in one
   rate limit bucket and hand Turnstile the wrong address to score. */
app.set('trust proxy', 1);

/* The page and the API share an origin, so cross-origin access is not needed.
   Only the site's own origins are allowed, in case the form is ever embedded. */
app.use(cors({ origin: ['https://eguven.dev', 'https://www.eguven.dev'] }));

/* Response headers for every answer (pages, API, static files). Traefik adds
   none of these. CSP is left out on purpose: the page has an inline theme
   script plus Ahrefs and Turnstile, so it needs a report-only trial first. */
app.use((req, res, next) => {
    res.set({
        'X-Content-Type-Options': 'nosniff',
        'X-Frame-Options': 'DENY',
        'Referrer-Policy': 'strict-origin-when-cross-origin',
        'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
        'Strict-Transport-Security': 'max-age=31536000; includeSubDomains',
    });
    next();
});
app.use(express.json({ limit: '64kb' }));

/* Site arama motorlarına kapalı. Header, HTML meta'dan ayrı bir katman: statik
   dosyalara (llms.txt, sitemap.xml, resimler), /api'ye ve JS'siz yasal
   sayfalara da ulaşır. robots.txt bilerek Disallow demiyor; crawler sayfaya
   giremezse noindex'i göremez ve adres indekste kalabilir. */
app.use((req, res, next) => {
    res.set('X-Robots-Tag', 'noindex, nofollow');
    next();
});

/* Public front-end configuration.
   The Turnstile site key is not a secret, it ships in the page either way.
   Serving it from here rather than baking it into the bundle means rotating
   the key is an env change and a restart, not a rebuild and a redeploy. */
app.get('/api/config', (req, res) => {
    res.set('Cache-Control', 'no-store');
    res.json({ turnstileSiteKey: process.env.CLOUDFLARE_SITE_KEY || '' });
});

app.use('/api/contact', contactRoutes);

/* Mobil uygulamaların yasal belgeleri. SPA kabuğundan ÖNCE bağlanır: aşağıdaki
   `/*splat` her adresi React'e yollar ve buradaki tam HTML hiç çalışmazdı.
   Bu sayfalar JavaScript'siz okunabilir olmak zorunda, çünkü mağazaların
   gizlilik politikası denetimi ve bağlantı sağlık kontrolleri de tıpkı sosyal
   kart crawler'ları gibi JS çalıştırmıyor. */
app.use(legalRoutes);

/* ---------------------------------------------------------------------------
 *  TAŞINMIŞ ADRESLER
 *
 *  CRMSolid artık Pinlyx, PlayerSells ise sitede değil. İki adres de aylarca
 *  basıldı ve indekslendi; 404 vermek yerine 301 ile devrediyorlar, böylece
 *  birikmiş sıralama yeni adrese geçiyor. SPA kabuğundan ÖNCE bağlı, çünkü
 *  aşağıdaki `/*splat` her adrese cevap verir ve bu ikisini de yutardı.
 * ------------------------------------------------------------------------- */

const MOVED = {
    '/projects/crmsolid': '/#work',
    '/projects/playersells': '/',
    /* 2026-12: the site became one page. Old sections land on their anchor. */
    '/projects/pinlyx': '/#work',
    '/contact': '/#contact',
    '/articles': '/',
    '/ai': '/',
};

app.use((req, res, next) => {
    const to = MOVED[req.path.replace(/\/+$/, '') || '/'];
    if (to) return res.redirect(301, to);
    next();
});

/* Serve the built assets, but never index.html: with the default `index`
   behaviour a request for / is answered here, straight off disk, and never
   reaches the handler below that writes the social card tags. The front page
   is the most shared address on the site, so it is the one that must not slip
   past. Every path now ends at the same place. */
app.use(express.static(path.join(__dirname, '../dist'), { index: false }));

/* ---------------------------------------------------------------------------
 *  SOCIAL CARDS
 *
 *  A crawler from LinkedIn, Slack or X reads the HTML it is given and stops.
 *  It runs no JavaScript, so a single page app that writes its own meta tags
 *  in React has, as far as every one of them is concerned, no meta tags at
 *  all: the link renders as a bare URL. The head has to be right in the
 *  response, which means here.
 *
 *  Titles and descriptions are in English on purpose. This is the shared
 *  document that a link preview is built from, and the site's default
 *  edition is English; the reader's own language is applied by React a
 *  moment later, in the page they actually see.
 * ------------------------------------------------------------------------- */

const SITE = 'https://eguven.dev';
const OG_IMAGE = `${SITE}/og-default.png`;

const CARDS = {
    '/': {
        title: 'Güven Yazılım · AI agents, CRM automation and SEO',
        description:
            'One-person studio in Istanbul. AI agents and MCP servers, CRM automation, SEO, Google and Meta ads, X growth and web software for small businesses. Fixed scope, fixed price.',
    },
};

const escapeAttr = (value) =>
    String(value).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');

const cardFor = (pathname) => CARDS[pathname.replace(/\/+$/, '') || '/'] || CARDS['/'];

/* Read once. The file only changes on deploy, and a deploy restarts this. */
const shell = fs.readFileSync(path.join(__dirname, '../dist/index.html'), 'utf8');

const sendShell = (req, res) => {
    const card = cardFor(req.path);
    const url = SITE + (req.path === '/' ? '/' : req.path.replace(/\/+$/, ''));
    const tags = [
        `<meta property="og:type" content="website" />`,
        `<meta property="og:site_name" content="eguven.dev" />`,
        `<meta property="og:url" content="${escapeAttr(url)}" />`,
        `<meta property="og:title" content="${escapeAttr(card.title)}" />`,
        `<meta property="og:description" content="${escapeAttr(card.description)}" />`,
        `<meta property="og:image" content="${OG_IMAGE}" />`,
        `<meta property="og:image:width" content="1200" />`,
        `<meta property="og:image:height" content="630" />`,
        `<meta property="og:image:alt" content="Güven Yazılım: AI agents, CRM automation and SEO for small businesses" />`,
        `<meta name="twitter:card" content="summary_large_image" />`,
        `<meta name="twitter:creator" content="@e_guvenn" />`,
        `<meta name="twitter:title" content="${escapeAttr(card.title)}" />`,
        `<meta name="twitter:description" content="${escapeAttr(card.description)}" />`,
        `<meta name="twitter:image" content="${OG_IMAGE}" />`,
        `<link rel="canonical" href="${escapeAttr(url)}" />`,
    ].join('\n  ');

    /* Anything that is not the front page and was not handled above never existed:
       say so, while still showing the page. */
    res.status(req.path === '/' ? 200 : 404).type('html').send(shell.replace('</head>', `  ${tags}\n</head>`));
};

/* Both, deliberately. In Express 5 `/*splat` requires at least one segment,
   so it does not match the bare root; with express.static no longer serving
   index.html, registering only the wildcard leaves the front page answering
   404. The two routes together cover every address. */
app.get('/', sendShell);
app.get('/*splat', sendShell);

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
