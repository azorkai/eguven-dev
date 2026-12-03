/* ---------------------------------------------------------------------------
 *  SEO: PER-LANGUAGE HEAD
 *
 *  The site is one React page in two editions at two addresses: English at `/`
 *  and Turkish at `/tr`. Search engines and link-preview crawlers read the
 *  first HTML they are given, so title, description, canonical, hreflang,
 *  og:locale and the JSON-LD are written here, into that HTML, in the page's
 *  own language. React only fills in the visible page afterwards.
 *
 *  Keep `title` and `description` in step with `meta` in src/content.ts.
 * ------------------------------------------------------------------------- */

export const SITE = 'https://eguven.dev';
export const OG_IMAGE = `${SITE}/og-default.png`;

export const PAGES = {
    en: {
        path: '/',
        locale: 'en_US',
        title: 'Güven Yazılım · AI agents, CRM automation and SEO',
        description:
            'Güven Yazılım is a one-person studio in Istanbul. AI agents and MCP servers, CRM automation, SEO, Google and Meta ads, X growth and web software for small businesses. Fixed scope, fixed price.',
        ogAlt: 'Güven Yazılım: AI agents, CRM automation and SEO for small businesses',
    },
    tr: {
        path: '/tr',
        locale: 'tr_TR',
        title: 'Güven Yazılım · Yapay zekâ asistanı, CRM otomasyonu ve SEO',
        description:
            'Güven Yazılım, İstanbul’da tek kişilik bir stüdyo. Küçük işletmeler için yapay zekâ asistanı ve MCP sunucusu, CRM otomasyonu, SEO, Google ve Meta reklam yönetimi, X büyütme ve web yazılım. Net kapsam, sabit fiyat.',
        ogAlt: 'Güven Yazılım: küçük işletmeler için yapay zekâ asistanı, CRM otomasyonu ve SEO',
    },
};

export const urlFor = (lang) => SITE + (PAGES[lang].path === '/' ? '/' : PAGES[lang].path);

const SAME_AS = [
    'https://github.com/azorkai',
    'https://www.linkedin.com/in/eguvendev/',
    'https://x.com/e_guvenn',
    'https://github.com/Pinlyx',
];

const KNOWS_ABOUT = [
    'C#', '.NET', 'ASP.NET Core', 'Entity Framework Core', 'React', 'TypeScript', 'Next.js', 'React Native',
    'PostgreSQL', 'Redis', 'DuckDB', 'Docker', 'Traefik', 'GitHub Actions', 'Python', 'FastAPI',
    'Model Context Protocol', 'Multi-tenant SaaS', 'SEO', 'CRM automation', 'Google Ads', 'Meta Ads',
];

/* Text that differs by language. Everything else in the graph is shared. */
const TEXT = {
    en: {
        personJob: 'Founder, Güven Yazılım; Full Stack Developer',
        personDesc:
            'Full stack developer in Istanbul. C# / .NET and React since 2018. Runs Güven Yazılım, builds and operates Pinlyx, an omnichannel AI CRM, Combup, an AI stylist app, and Klakix, an AI video studio.',
        university: 'Istanbul Aydin University',
        businessDesc:
            'One-person studio in Istanbul building AI agents and MCP servers, CRM automation, SEO, Google and Meta ads management, social media and X growth, and web software for small businesses. Fixed scope, fixed price.',
        remote: 'Remote, worldwide',
        offers: [
            ['AI assistants and MCP servers', 'Custom AI assistants that answer from your documents and connect to your CRM, email and spreadsheets, and custom MCP servers so Claude or Cursor can run your product.'],
            ['CRM and sales automation', 'CRM setup, pipelines, contact import, and follow-up automation by email, WhatsApp and Telegram with lead scoring.'],
            ['SEO', 'Technical SEO audits from Search Console data, keyword research from real search volume, content, indexing and outreach.'],
            ['Google Ads and Meta ads management', 'Campaign structure, creatives, conversion tracking and budget optimisation against return on ad spend.'],
            ['Social media and X growth', 'Organic-only X and social media management: content plan, daily posting, engagement and short AI-made videos.'],
            ['Web software and MVP development', 'Web apps, dashboards, APIs and SaaS MVPs in C# / .NET, React and Next.js, plus mobile apps in React Native.'],
        ],
    },
    tr: {
        personJob: 'Kurucu, Güven Yazılım; Full Stack Geliştirici',
        personDesc:
            'İstanbul’da full stack geliştirici. 2018’den beri C# / .NET ve React. Güven Yazılım’ı yürütüyor; çok kanallı yapay zekâ CRM’i Pinlyx’i, yapay zekâ stil asistanı uygulaması Combup’ı ve yapay zekâ video stüdyosu Klakix’i geliştirip işletiyor.',
        university: 'İstanbul Aydın Üniversitesi',
        businessDesc:
            'İstanbul’da tek kişilik stüdyo: küçük işletmeler için yapay zekâ asistanı ve MCP sunucusu, CRM otomasyonu, SEO, Google ve Meta reklam yönetimi, sosyal medya ve X büyütme ve web yazılım. Net kapsam, sabit fiyat.',
        remote: 'Uzaktan, dünya geneli',
        offers: [
            ['Yapay zekâ asistanı ve MCP sunucusu', 'Belgelerinizden cevap veren, CRM, e-posta ve e-tablolarınıza bağlanan özel yapay zekâ asistanları ve Claude ya da Cursor’un ürününüzü yönetebilmesi için özel MCP sunucuları.'],
            ['CRM ve satış otomasyonu', 'CRM kurulumu, satış hattı, müşteri aktarımı ve e-posta, WhatsApp ve Telegram ile otomatik takip mesajları, aday puanlama.'],
            ['SEO', 'Search Console verisinden teknik SEO denetimi, gerçek arama hacmine dayalı anahtar kelime araştırması, içerik, dizine aldırma ve tanıtım.'],
            ['Google Ads ve Meta reklam yönetimi', 'Kampanya yapısı, reklam görselleri, dönüşüm takibi ve reklam harcamasının getirisine göre bütçe optimizasyonu.'],
            ['Sosyal medya ve X büyütme', 'Yalnızca organik X ve sosyal medya yönetimi: içerik planı, günlük paylaşım, etkileşim ve kısa yapay zekâ videoları.'],
            ['Web yazılım ve MVP geliştirme', 'C# / .NET, React ve Next.js ile web uygulaması, panel, API ve SaaS MVP’leri; React Native ile mobil uygulamalar.'],
        ],
    },
};

export function jsonLd(lang) {
    const t = TEXT[lang];
    const page = PAGES[lang];
    const url = urlFor(lang);
    const langs = ['Turkish', 'English'];
    const business = { '@id': `${SITE}/#business` };
    return {
        '@context': 'https://schema.org',
        '@graph': [
            {
                '@type': 'Person',
                '@id': `${SITE}/#person`,
                name: 'Emirhan Güven',
                alternateName: 'Emirhan Guven',
                jobTitle: t.personJob,
                description: t.personDesc,
                url: SITE,
                email: 'mailto:contact@eguven.dev',
                worksFor: business,
                address: { '@type': 'PostalAddress', addressLocality: 'Istanbul', addressCountry: 'TR' },
                alumniOf: { '@type': 'CollegeOrUniversity', name: t.university },
                knowsLanguage: langs,
                sameAs: SAME_AS,
                knowsAbout: KNOWS_ABOUT,
            },
            {
                '@type': ['ProfessionalService', 'Organization'],
                '@id': `${SITE}/#business`,
                name: 'Güven Yazılım',
                alternateName: 'Guven Yazilim',
                url: SITE,
                logo: `${SITE}/icon-512.png`,
                image: OG_IMAGE,
                description: t.businessDesc,
                founder: { '@id': `${SITE}/#person` },
                email: 'contact@eguven.dev',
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
                    availableLanguage: langs,
                },
                sameAs: SAME_AS,
                makesOffer: t.offers.map(([name, description]) => ({
                    '@type': 'Offer',
                    itemOffered: { '@type': 'Service', name, description, provider: business },
                })),
            },
            {
                '@type': 'WebSite',
                '@id': `${SITE}/#website`,
                url: SITE,
                name: 'Güven Yazılım',
                inLanguage: ['en', 'tr'],
                publisher: business,
            },
            {
                '@type': 'WebPage',
                '@id': `${url}#webpage`,
                url,
                name: page.title,
                description: page.description,
                inLanguage: lang,
                isPartOf: { '@id': `${SITE}/#website` },
                about: business,
            },
        ],
    };
}
