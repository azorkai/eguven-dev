
import express from 'express';
import cors from 'cors';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import contactRoutes from './routes/contact.js';
import legalRoutes from './routes/legal.js';
import { PAGES, OG_IMAGE, jsonLd, urlFor } from './seo.js';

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

/* Arama motorlarına açık: sayfalara X-Robots-Tag yok. Yalnızca API'ye ve bilerek
   gizli tutulan yasal sayfalara (/legal, ayrıca kendi meta robots'ları var)
   noindex başlığı gider. */
app.use(['/api', '/legal'], (req, res, next) => {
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

/* /tr/<old path> lands on the Turkish edition's own anchor. */
const withTr = (to) => (to === '/' ? '/tr' : `/tr${to.slice(1)}`);

app.use((req, res, next) => {
    const clean = req.path.replace(/\/+$/, '') || '/';
    if (MOVED[clean]) return res.redirect(301, MOVED[clean]);
    if (clean.startsWith('/tr/') && MOVED[clean.slice(3)]) return res.redirect(301, withTr(MOVED[clean.slice(3)]));
    next();
});

/* Serve the built assets, but never index.html: with the default `index`
   behaviour a request for / is answered here, straight off disk, and never
   reaches the handler below that writes the social card tags. The front page
   is the most shared address on the site, so it is the one that must not slip
   past. Every path now ends at the same place. */
app.use(express.static(path.join(__dirname, '../dist'), { index: false }));

/* ---------------------------------------------------------------------------
 *  THE HEAD, PER LANGUAGE
 *
 *  A crawler from Google, LinkedIn, Slack or X reads the HTML it is given and
 *  stops (or renders later, on its own schedule). A single page app that writes
 *  its own meta tags in React has, as far as the first fetch is concerned, none:
 *  the head has to be right in the response, which means here.
 *
 *  Two editions, two addresses: `/` is English, `/tr` is Turkish. Each gets its
 *  own <html lang>, title, description, canonical, hreflang pair (plus
 *  x-default), og:locale and JSON-LD, from server/seo.js. There is deliberately
 *  no redirect by browser language: Googlebot crawls from the US and must see
 *  both editions at their own addresses. The language button is a plain link.
 * ------------------------------------------------------------------------- */

const escapeAttr = (value) =>
    String(value).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');

/* Read once. The file only changes on deploy, and a deploy restarts this. */
const shell = fs.readFileSync(path.join(__dirname, '../dist/index.html'), 'utf8');

/* Which edition an address belongs to, and whether the address is real. */
const resolve = (pathname) => {
    if (pathname === '/') return { lang: 'en', ok: true };
    if (pathname === '/tr') return { lang: 'tr', ok: true };
    return { lang: pathname.startsWith('/tr/') ? 'tr' : 'en', ok: false };
};

const renderShell = (lang, ok) => {
    const page = PAGES[lang];
    const other = lang === 'en' ? 'tr' : 'en';
    const url = urlFor(lang);
    const head = [
        `<meta property="og:type" content="website" />`,
        `<meta property="og:site_name" content="eguven.dev" />`,
        `<meta property="og:locale" content="${page.locale}" />`,
        `<meta property="og:locale:alternate" content="${PAGES[other].locale}" />`,
        `<meta property="og:url" content="${url}" />`,
        `<meta property="og:title" content="${escapeAttr(page.title)}" />`,
        `<meta property="og:description" content="${escapeAttr(page.description)}" />`,
        `<meta property="og:image" content="${OG_IMAGE}" />`,
        `<meta property="og:image:width" content="1200" />`,
        `<meta property="og:image:height" content="630" />`,
        `<meta property="og:image:alt" content="${escapeAttr(page.ogAlt)}" />`,
        `<meta name="twitter:card" content="summary_large_image" />`,
        `<meta name="twitter:creator" content="@e_guvenn" />`,
        `<meta name="twitter:title" content="${escapeAttr(page.title)}" />`,
        `<meta name="twitter:description" content="${escapeAttr(page.description)}" />`,
        `<meta name="twitter:image" content="${OG_IMAGE}" />`,
        `<link rel="canonical" href="${url}" />`,
        `<link rel="alternate" hreflang="en" href="${urlFor('en')}" />`,
        `<link rel="alternate" hreflang="tr" href="${urlFor('tr')}" />`,
        `<link rel="alternate" hreflang="x-default" href="${urlFor('en')}" />`,
        /* `<` is escaped so no string in the graph can close the script block. */
        `<script type="application/ld+json">${JSON.stringify(jsonLd(lang)).replace(/</g, '\u003c')}</script>`,
    ];

    /* An address that does not exist still shows the page (status 404), but must
       not claim a canonical or an alternate, and must stay out of the index. */
    const tags = ok ? head : [`<meta name="robots" content="noindex" />`];

    return shell
        .replace(/<html lang="[^"]*"/, `<html lang="${lang}"`)
        .replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeAttr(page.title)}</title>`)
        .replace(/<meta name="description"[\s\S]*?\/>/, `<meta name="description" content="${escapeAttr(page.description)}" />`)
        .replace('</head>', `  ${tags.join('\n  ')}\n</head>`);
};

const sendShell = (req, res) => {
    /* /tr/ is the same page as /tr: one address per page. */
    if (req.path === '/tr/') return res.redirect(301, '/tr');
    const { lang, ok } = resolve(req.path);
    res.status(ok ? 200 : 404).type('html').send(renderShell(lang, ok));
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
