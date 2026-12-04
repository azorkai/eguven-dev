
import express from 'express';
import cors from 'cors';
import compression from 'compression';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import contactRoutes from './routes/contact.js';
import legalRoutes from './routes/legal.js';
import { mountPages } from './pages.js';


const __dirname = path.dirname(fileURLToPath(import.meta.url));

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
/* Traefik passes responses through as they are, so the app compresses its own
   HTML, CSS, JS and SVG. Images and fonts are already compressed and skipped. */
app.use(compression());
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
    /* 2026-12: services and the CV got their own pages. */
    '/hizmetler': '/tr/hizmetler',
    '/resume': '/cv',
    '/en': '/',
};

/* Addresses that only exist under /tr. */
const MOVED_TR = {
    '/tr/services': '/tr/hizmetler',
    '/tr/en': '/',
};

/* /tr/<old path> lands on the Turkish edition of the same target. */
const withTr = (to) => {
    if (to === '/') return '/tr';
    if (to.startsWith('/#')) return `/tr${to.slice(1)}`;
    if (to === '/tr' || to.startsWith('/tr/')) return to;
    return `/tr${to}`;
};

app.use((req, res, next) => {
    const clean = req.path.replace(/\/+$/, '') || '/';
    if (MOVED[clean]) return res.redirect(301, MOVED[clean]);
    if (MOVED_TR[clean]) return res.redirect(301, MOVED_TR[clean]);
    if (clean.startsWith('/tr/') && MOVED[clean.slice(3)]) {
        const to = withTr(MOVED[clean.slice(3)]);
        if (to !== clean) return res.redirect(301, to);
    }
    /* One address per page: /services/ and /tr/ go to /services and /tr. */
    if (req.path !== '/' && req.path.endsWith('/') && !req.path.startsWith('/api/')) {
        const q = req.originalUrl.slice(req.path.length);
        return res.redirect(301, clean + q);
    }
    next();
});

mountPages(app);

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
