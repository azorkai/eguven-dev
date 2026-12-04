/* ---------------------------------------------------------------------------
 *  THE HEAD, PER PAGE AND LANGUAGE
 *
 *  Crawlers (Google, Bing, ChatGPT, Perplexity, link previews) read the first
 *  HTML they are given. The server renders the page body with React and asks
 *  this module for the head: title, description, canonical, hreflang (en, tr,
 *  x-default), Open Graph and one JSON-LD @graph per page.
 * ------------------------------------------------------------------------- */
import { COPY } from '../content';
import { CV } from './cv';
import { ALL_ROUTES, SITE, pathFor, sibling, urlFor, type Route } from './routes';
import { SERVICE_LIST, SERVICES, formatPrice, startingPackage } from './services';
import type { Lang, ServicePage } from './types';

const BRAND = 'Güven Yazılım';

/* Every page has its own share image, made by scripts/og.mjs from ogCard()
   below and served as a static file: /og/<name>.png, 1200 x 630. */
export const ogName = (route: Route) => (pathFor(route) === '/' ? 'home' : pathFor(route).slice(1).split('/').join('-'));
export const ogImage = (route: Route) => `${SITE}/og/${ogName(route)}.png`;
export const OG_IMAGE = `${SITE}/og/home.png`;

/* The person's own profiles, and the company's. Bing and Google both read
   sameAs to tie the site to the same entity elsewhere. */
const PERSON_SAME_AS = [
    'https://www.linkedin.com/in/eguvendev/',
    'https://github.com/azorkai',
    'https://x.com/e_guvenn',
    'https://github.com/Pinlyx',
];
const BUSINESS_SAME_AS = ['https://www.linkedin.com/company/guven-yazilim/'];

const KNOWS_ABOUT = [
    'C#', '.NET', 'ASP.NET Core', 'Entity Framework Core', 'React', 'TypeScript', 'Next.js', 'React Native',
    'PostgreSQL', 'Redis', 'DuckDB', 'Docker', 'Traefik', 'GitHub Actions', 'Python', 'FastAPI',
    'Model Context Protocol', 'AI agents', 'Multi-tenant SaaS', 'SEO', 'CRM automation', 'Google Ads', 'Meta Ads',
];

const TEXT = {
    en: {
        personJob: 'Founder, Güven Yazılım; Full Stack Developer',
        personDesc:
            'Full stack developer in Istanbul. C# / .NET and React since 2018. Runs Güven Yazılım, builds and operates Pinlyx, an omnichannel AI CRM, Combup, an AI stylist app, and Klakix, an AI video studio.',
        university: 'Istanbul Aydin University',
        businessDesc:
            'One-person studio in Istanbul building AI agents and MCP servers, AI chatbots, CRM automation, SEO, Google and Meta ads management, social media and X growth, and web software for small businesses. Fixed scope, fixed price.',
        remote: 'Remote, worldwide',
    },
    tr: {
        personJob: 'Kurucu, Güven Yazılım; Full Stack Geliştirici',
        personDesc:
            'İstanbul’da full stack geliştirici. 2018’den beri C# / .NET ve React. Güven Yazılım’ı yürütüyor; çok kanallı yapay zekâ CRM’i Pinlyx’i, yapay zekâ stil asistanı uygulaması Combup’ı ve yapay zekâ video stüdyosu Klakix’i geliştirip işletiyor.',
        university: 'İstanbul Aydın Üniversitesi',
        businessDesc:
            'İstanbul’da tek kişilik stüdyo: küçük işletmeler için yapay zekâ ajanı ve MCP sunucusu, yapay zekâ asistanı, CRM otomasyonu, SEO, Google ve Meta reklam yönetimi, sosyal medya ve X büyütme ve web yazılım. Net kapsam, sabit fiyat.',
        remote: 'Uzaktan, dünya geneli',
    },
};

export type Head = {
    lang: Lang;
    title: string;
    description: string;
    canonical: string;
    alternates: { en: string; tr: string } | null;
    ogType: 'website' | 'profile';
    ogImage: string;
    ogAlt: string;
    noindex: boolean;
    jsonLd: object | null;
};

const withBrand = (title: string) => (title.includes(BRAND) || title.length + BRAND.length + 3 > 62 ? title : `${title} · ${BRAND}`);

function pageCopy(route: Route): { title: string; description: string } {
    const t = COPY[route.lang];
    switch (route.kind) {
        case 'home': return { title: t.meta.title, description: t.meta.description };
        case 'services': return { title: withBrand(t.ui.index.title), description: t.ui.index.description };
        case 'service': {
            const p = SERVICES[route.id][route.lang];
            return { title: withBrand(p.title), description: p.description };
        }
        case 'cv': return { title: CV[route.lang].title, description: CV[route.lang].description };
        case 'notfound': return { title: `${t.ui.notFound.title} · ${BRAND}`, description: t.ui.notFound.text };
    }
}

/* ------------------------------------------------------------------ JSON-LD */

const ids = {
    person: `${SITE}/#person`,
    business: `${SITE}/#business`,
    website: `${SITE}/#website`,
};

function priceRange(lang: Lang): string {
    const priced = SERVICE_LIST.flatMap((s) => s[lang].pricing.packages).filter((k) => k.price !== null);
    if (!priced.length) return '';
    const lo = priced.reduce((a, b) => ((b.price as number) < (a.price as number) ? b : a));
    const hi = priced.reduce((a, b) => ((b.price as number) > (a.price as number) ? b : a));
    return `${formatPrice(lo.price as number, lo.currency)} - ${formatPrice(hi.price as number, hi.currency)}`;
}

function baseGraph(lang: Lang) {
    const t = TEXT[lang];
    const langs = ['Turkish', 'English'];
    const business = { '@id': ids.business };
    return [
        {
            '@type': 'Person',
            '@id': ids.person,
            name: 'Emirhan Güven',
            alternateName: 'Emirhan Guven',
            jobTitle: t.personJob,
            description: t.personDesc,
            url: SITE + '/',
            image: `${SITE}/icon-512.png`,
            email: 'mailto:contact@eguven.dev',
            worksFor: business,
            address: { '@type': 'PostalAddress', addressLocality: 'Istanbul', addressCountry: 'TR' },
            alumniOf: { '@type': 'CollegeOrUniversity', name: t.university },
            knowsLanguage: langs,
            sameAs: PERSON_SAME_AS,
            knowsAbout: KNOWS_ABOUT,
        },
        {
            '@type': ['ProfessionalService', 'Organization'],
            '@id': ids.business,
            name: BRAND,
            alternateName: 'Guven Yazilim',
            url: SITE + '/',
            logo: `${SITE}/icon-512.png`,
            image: OG_IMAGE,
            description: t.businessDesc,
            founder: { '@id': ids.person },
            email: 'contact@eguven.dev',
            telephone: '+447464228402',
            priceRange: priceRange(lang),
            address: { '@type': 'PostalAddress', addressLocality: 'Istanbul', addressCountry: 'TR' },
            areaServed: [
                { '@type': 'Country', name: 'Türkiye' },
                { '@type': 'Place', name: t.remote },
            ],
            availableLanguage: langs,
            contactPoint: {
                '@type': 'ContactPoint',
                contactType: 'sales',
                email: 'contact@eguven.dev',
                telephone: '+447464228402',
                url: 'https://wa.me/447464228402',
                availableLanguage: langs,
            },
            sameAs: BUSINESS_SAME_AS,
            hasOfferCatalog: {
                '@type': 'OfferCatalog',
                name: COPY[lang].ui.index.h1,
                itemListElement: SERVICE_LIST.map((s) => ({
                    '@type': 'Offer',
                    itemOffered: { '@id': `${urlFor({ kind: 'service', lang, id: s.id })}#service` },
                })),
            },
        },
        {
            '@type': 'WebSite',
            '@id': ids.website,
            url: SITE + '/',
            name: BRAND,
            inLanguage: ['en', 'tr'],
            publisher: { '@id': ids.business },
        },
    ];
}

function crumbs(route: Route) {
    const t = COPY[route.lang];
    const items: [string, string][] = [[t.nav.home, urlFor({ kind: 'home', lang: route.lang })]];
    if (route.kind === 'services' || route.kind === 'service') items.push([t.ui.index.h1, urlFor({ kind: 'services', lang: route.lang })]);
    if (route.kind === 'service') items.push([SERVICES[route.id][route.lang].name, urlFor(route)]);
    if (route.kind === 'cv') items.push([CV[route.lang].h1, urlFor(route)]);
    return {
        '@type': 'BreadcrumbList',
        '@id': `${urlFor(route)}#breadcrumb`,
        itemListElement: items.map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item })),
    };
}

function webPage(route: Route, type: string | string[], extra: object = {}) {
    const { title, description } = pageCopy(route);
    const url = urlFor(route);
    return {
        '@type': type,
        '@id': `${url}#webpage`,
        url,
        name: title,
        description,
        inLanguage: route.lang,
        isPartOf: { '@id': ids.website },
        about: { '@id': ids.business },
        ...(route.kind !== 'home' ? { breadcrumb: { '@id': `${url}#breadcrumb` } } : {}),
        ...extra,
    };
}

function faqPage(url: string, items: { q: string; a: string }[]) {
    return {
        '@type': 'FAQPage',
        '@id': `${url}#faq`,
        mainEntity: items.map((f) => ({
            '@type': 'Question',
            name: f.q,
            acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
    };
}

function serviceNode(route: Extract<Route, { kind: 'service' }>, p: ServicePage) {
    const url = urlFor(route);
    const offers = p.pricing.packages.map((k) => ({
        '@type': 'Offer',
        name: k.name,
        description: k.summary,
        url: `${url}#pricing`,
        ...(k.price !== null
            ? {
                price: k.price,
                priceCurrency: k.currency,
                ...(k.from
                    ? {
                        priceSpecification: {
                            '@type': 'PriceSpecification',
                            minPrice: k.price,
                            priceCurrency: k.currency,
                        },
                    }
                    : {}),
                ...(k.unit === 'month'
                    ? {
                        priceSpecification: {
                            '@type': 'UnitPriceSpecification',
                            price: k.price,
                            priceCurrency: k.currency,
                            unitCode: 'MON',
                            unitText: route.lang === 'tr' ? 'ay' : 'month',
                        },
                    }
                    : {}),
            }
            : {}),
        seller: { '@id': ids.business },
    }));
    return {
        '@type': 'Service',
        '@id': `${url}#service`,
        name: p.name,
        serviceType: p.serviceType,
        description: p.answer,
        url,
        inLanguage: route.lang,
        provider: { '@id': ids.business },
        areaServed: [
            { '@type': 'Country', name: 'Türkiye' },
            { '@type': 'Place', name: TEXT[route.lang].remote },
        ],
        availableChannel: {
            '@type': 'ServiceChannel',
            serviceUrl: 'https://wa.me/447464228402',
            availableLanguage: ['Turkish', 'English'],
        },
        offers,
    };
}

export function jsonLd(route: Route): object | null {
    if (route.kind === 'notfound') return null;
    const graph: object[] = baseGraph(route.lang);
    const url = urlFor(route);
    const t = COPY[route.lang];

    if (route.kind === 'home') {
        graph.push(webPage(route, 'WebPage'), faqPage(url, t.faq.items));
    } else if (route.kind === 'services') {
        graph.push(
            webPage(route, 'CollectionPage', { mainEntity: { '@id': `${url}#list` } }),
            crumbs(route),
            {
                '@type': 'ItemList',
                '@id': `${url}#list`,
                itemListElement: SERVICE_LIST.map((s, i) => ({
                    '@type': 'ListItem',
                    position: i + 1,
                    name: s[route.lang].name,
                    url: urlFor({ kind: 'service', lang: route.lang, id: s.id }),
                })),
            },
        );
    } else if (route.kind === 'service') {
        const p = SERVICES[route.id][route.lang];
        graph.push(
            webPage(route, 'WebPage', { mainEntity: { '@id': `${url}#service` } }),
            crumbs(route),
            serviceNode(route, p),
            faqPage(url, p.faq.items),
        );
    } else if (route.kind === 'cv') {
        graph.push(webPage(route, 'ProfilePage', { mainEntity: { '@id': ids.person }, dateModified: '2026-12-04' }), crumbs(route));
    }
    return { '@context': 'https://schema.org', '@graph': graph };
}

export function buildHead(route: Route): Head {
    const { title, description } = pageCopy(route);
    const real = route.kind !== 'notfound';
    const other = sibling(route);
    return {
        lang: route.lang,
        title,
        description,
        canonical: urlFor(route),
        alternates: real
            ? { en: urlFor(route.lang === 'en' ? route : other), tr: urlFor(route.lang === 'tr' ? route : other) }
            : null,
        ogType: route.kind === 'cv' ? 'profile' : 'website',
        ogImage: real ? ogImage(route) : OG_IMAGE,
        ogAlt: real ? `${ogCard(route).title} · ${BRAND}` : BRAND,
        noindex: !real,
        jsonLd: jsonLd(route),
    };
}

const esc = (v: string) => v.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');

/* The tags the server writes before </head>. Title, description and <html lang>
   are replaced in place in the shell. */
export function headTags(h: Head): string[] {
    if (h.noindex) return ['<meta name="robots" content="noindex" />'];
    const locale = (l: Lang) => (l === 'tr' ? 'tr_TR' : 'en_US');
    const tags = [
        `<link rel="canonical" href="${h.canonical}" />`,
        ...(h.alternates
            ? [
                `<link rel="alternate" hreflang="en" href="${h.alternates.en}" />`,
                `<link rel="alternate" hreflang="tr" href="${h.alternates.tr}" />`,
                `<link rel="alternate" hreflang="x-default" href="${h.alternates.en}" />`,
            ]
            : []),
        `<meta property="og:type" content="${h.ogType}" />`,
        `<meta property="og:site_name" content="eguven.dev" />`,
        `<meta property="og:locale" content="${locale(h.lang)}" />`,
        `<meta property="og:locale:alternate" content="${locale(h.lang === 'en' ? 'tr' : 'en')}" />`,
        `<meta property="og:url" content="${h.canonical}" />`,
        `<meta property="og:title" content="${esc(h.title)}" />`,
        `<meta property="og:description" content="${esc(h.description)}" />`,
        `<meta property="og:image" content="${h.ogImage}" />`,
        `<meta property="og:image:type" content="image/png" />`,
        `<meta property="og:image:width" content="1200" />`,
        `<meta property="og:image:height" content="630" />`,
        `<meta property="og:image:alt" content="${esc(h.ogAlt)}" />`,
        `<meta name="twitter:card" content="summary_large_image" />`,
        `<meta name="twitter:creator" content="@e_guvenn" />`,
        `<meta name="twitter:title" content="${esc(h.title)}" />`,
        `<meta name="twitter:description" content="${esc(h.description)}" />`,
        `<meta name="twitter:image" content="${h.ogImage}" />`,
        `<meta name="twitter:image:alt" content="${esc(h.ogAlt)}" />`,
        `<meta name="twitter:site" content="@e_guvenn" />`,
    ];
    /* `<` is escaped so no string in the graph can close the script block. */
    if (h.jsonLd) tags.push(`<script type="application/ld+json">${JSON.stringify(h.jsonLd).replace(/</g, '\\u003c')}</script>`);
    return tags;
}

export const escapeHtml = esc;

/* ------------------------------------------------------------------ sitemap and llms.txt */

export function sitemapXml(lastmod: string): string {
    const rows = ALL_ROUTES.map((r) => {
        const en = urlFor(r.lang === 'en' ? r : sibling(r));
        const tr = urlFor(r.lang === 'tr' ? r : sibling(r));
        const priority = r.kind === 'home' ? '1.0' : r.kind === 'service' || r.kind === 'services' ? '0.8' : '0.6';
        return [
            '  <url>',
            `    <loc>${urlFor(r)}</loc>`,
            `    <lastmod>${lastmod}</lastmod>`,
            `    <priority>${priority}</priority>`,
            `    <xhtml:link rel="alternate" hreflang="en" href="${en}" />`,
            `    <xhtml:link rel="alternate" hreflang="tr" href="${tr}" />`,
            `    <xhtml:link rel="alternate" hreflang="x-default" href="${en}" />`,
            '  </url>',
        ].join('\n');
    });
    return [
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
        ...rows,
        '</urlset>',
        '',
    ].join('\n');
}

export { pathFor };

/* ------------------------------------------------------------------ share images */

export type OgCard = { name: string; lang: Lang; eyebrow: string; title: string; big?: string; bigUnit?: string; note: string };

const OG_TEXT = {
    en: { from: 'starting price', quoted: 'Price on request', note: 'Fixed scope, fixed price', cvNote: 'C# / .NET and React since 2018', all: 'AI agents · CRM · SEO · Ads · Web' },
    tr: { from: 'başlangıç fiyatı', quoted: 'Teklifle', note: 'Net kapsam, sabit fiyat', cvNote: "2018'den beri C# / .NET ve React", all: 'Yapay zekâ · CRM · SEO · Reklam · Web' },
};

export function ogCard(route: Route): OgCard {
    const t = COPY[route.lang];
    const o = OG_TEXT[route.lang];
    const name = ogName(route);
    switch (route.kind) {
        case 'service': {
            const p = SERVICES[route.id][route.lang];
            const k = startingPackage(route.id, route.lang);
            const big = k && k.price !== null ? formatPrice(k.price, k.currency) : undefined;
            return {
                name,
                lang: route.lang,
                eyebrow: p.name,
                title: p.h1,
                big,
                bigUnit: big ? (k!.unit === 'month' ? t.ui.perMonth : o.from) : undefined,
                note: big ? o.note : o.quoted,
            };
        }
        case 'services':
            return { name, lang: route.lang, eyebrow: t.services.label, title: t.ui.index.h1, note: o.all };
        case 'cv':
            return { name, lang: route.lang, eyebrow: CV[route.lang].role, title: 'Emirhan Güven', note: o.cvNote };
        default:
            return { name, lang: route.lang, eyebrow: 'Emirhan Güven', title: t.hero.lead, big: route.lang === 'tr' ? '12.434' : '12,434', bigUnit: route.lang === 'tr' ? 'aylık Google tıklaması' : 'Google clicks a month', note: o.note };
    }
}

export const ogCards = (): OgCard[] => ALL_ROUTES.map(ogCard);
