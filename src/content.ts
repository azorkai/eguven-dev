/* Everything the page says, in both languages. Facts follow the CV
   (Downloads/İŞ BAŞVURU, 2026-11) and the service offer (2026-12-03). Prices
   are the published starting packages; the SEO figures are Search Console. */

export type Lang = 'en' | 'tr';

export const LINKS = {
    email: 'contact@eguven.dev',
    github: 'https://github.com/azorkai',
    linkedin: 'https://www.linkedin.com/in/eguvendev/',
    x: 'https://x.com/e_guvenn',
    cv: '/emirhan-guven-cv.pdf',
    whatsapp: 'https://wa.me/447464228402',
    pinlyx: 'https://pinlyx.com',
    combup: 'https://combup.com',
    klakix: 'https://klakix.com',
};

/* The page shows the first FEATURED_REPOS; the full list stays on GitHub. */
export const FEATURED_REPOS = 4;

export type Repo = { name: string; href: string; lang: string; desc: Record<Lang, string> };

export const REPOS: Repo[] = [
    {
        name: 'pinlyx-mcp',
        href: 'https://github.com/Pinlyx/pinlyx-mcp',
        lang: 'TypeScript',
        desc: {
            en: 'MCP server for Pinlyx: answer customer DMs and manage deals from any MCP client.',
            tr: "Pinlyx için MCP sunucusu: müşteri mesajlarını ve fırsatları herhangi bir MCP istemcisinden yönet.",
        },
    },
    {
        name: 'glint',
        href: 'https://github.com/azorkai/glint',
        lang: 'Rust',
        desc: {
            en: 'Native Twitch desktop client. Streams, chat and 7TV/BTTV/FFZ emotes, no Electron.',
            tr: 'Yerel Twitch masaüstü istemcisi. Yayın, sohbet ve 7TV/BTTV/FFZ emojileri, Electron yok.',
        },
    },
    {
        name: 'hush',
        href: 'https://github.com/azorkai/hush',
        lang: 'Rust',
        desc: {
            en: 'Lightweight native Signal desktop client for Windows, macOS and Linux.',
            tr: 'Windows, macOS ve Linux için hafif, yerel Signal masaüstü istemcisi.',
        },
    },
    {
        name: 'modstead',
        href: 'https://github.com/azorkai/modstead',
        lang: 'TypeScript',
        desc: {
            en: 'Mod manager for Microsoft Flight Simulator with a built-in career mode. Tauri and Rust.',
            tr: 'Microsoft Flight Simulator için kariyer modlu mod yöneticisi. Tauri ve Rust.',
        },
    },
    {
        name: 'pinlyx-dotnet',
        href: 'https://github.com/Pinlyx/pinlyx-dotnet',
        lang: 'C#',
        desc: {
            en: 'Official .NET SDK for the Pinlyx API. netstandard2.0, net8.0 and net9.0.',
            tr: 'Pinlyx API için resmi .NET SDK. netstandard2.0, net8.0 ve net9.0.',
        },
    },
    {
        name: 'huawei-matebook-linux-audio',
        href: 'https://github.com/azorkai/huawei-matebook-m1080-linux-audio',
        lang: 'Shell',
        desc: {
            en: 'Kernel patches that bring up speaker output on AMD Renoir and ES8316 laptops. DKMS.',
            tr: 'AMD Renoir ve ES8316 dizüstülerde hoparlörü çalıştıran çekirdek yamaları. DKMS.',
        },
    },
    {
        name: 'turkey-business-digital-data',
        href: 'https://github.com/Pinlyx/turkey-business-digital-data',
        lang: 'Data',
        desc: {
            en: 'Open dataset on the digital presence of 1.79 million businesses in Türkiye. CC BY 4.0.',
            tr: "Türkiye'deki 1,79 milyon işletmenin dijital varlığı üzerine açık veri seti. CC BY 4.0.",
        },
    },
];

export const LANG_COLOR: Record<string, string> = {
    Rust: '#dea584',
    TypeScript: '#3178c6',
    'C#': '#178600',
    Shell: '#89e051',
    Data: '#8b949e',
};

export const STACK: { group: Record<Lang, string>; items: string }[] = [
    { group: { en: 'Backend', tr: 'Backend' }, items: 'C# · .NET 8 · ASP.NET Core · EF Core · SignalR · Node.js · Python (FastAPI)' },
    { group: { en: 'Frontend', tr: 'Frontend' }, items: 'TypeScript · React 19 · Next.js · Tailwind CSS · React Native (Expo) · Electron' },
    { group: { en: 'Data', tr: 'Veri' }, items: 'PostgreSQL · Redis · MySQL · DuckDB' },
    { group: { en: 'Infra', tr: 'Altyapı' }, items: 'Docker · Traefik · GitHub Actions · Linux (Hetzner)' },
    { group: { en: 'AI', tr: 'Yapay zekâ' }, items: 'Anthropic API · Claude Agent SDK · OpenAI API · MCP servers' },
    { group: { en: 'Testing', tr: 'Test' }, items: 'NUnit · pytest · Vitest · Playwright' },
];

/* Search Console, Google clicks per month, my own portfolio of sites (not client work). */
export const SEO_CLICKS: { key: string; value: number }[] = [
    { key: '2026-08', value: 932 },
    { key: '2026-09', value: 3431 },
    { key: '2026-10', value: 9543 },
    { key: '2026-11', value: 12434 },
];

export type Service = {
    title: string;
    lead: string;
    points: [string, string, string];
    /* null price = no fixed package, the card links to the contact form */
    price: string | null;
};

const en = {
    meta: {
        title: 'Güven Yazılım · AI agents, CRM automation and SEO',
        description:
            'Güven Yazılım is a one-person studio in Istanbul. AI agents and MCP servers, CRM automation, SEO, Google and Meta ads, X growth and web software for small businesses. Fixed scope, fixed price.',
    },
    nav: { services: 'Services', work: 'Proof', process: 'Process', about: 'Background', contact: 'Contact' },
    hero: {
        status: 'Taking on new projects',
        lead: 'I build AI agents, CRM automation and SEO that grows traffic, for small businesses.',
        body: 'Güven Yazılım is a one-person studio in Istanbul, run by Emirhan Güven. Clear scope, fixed price, working software at the end. I use the same tools every day on my own products: Pinlyx, Combup and Klakix.',
        whatsapp: 'Message on WhatsApp',
        project: 'Describe your project',
        whatsappText: 'Hi, I found you through eguven.dev. I would like to talk about a project.',
    },
    services: {
        label: 'Services',
        from: 'from',
        perMonth: '/ month',
        quote: 'Get a quote',
        note: 'Prices are starting points for a defined scope. I confirm the scope and the total before any work starts.',
        items: [
            {
                title: 'AI assistants and MCP',
                lead: 'An assistant that does a job, not a chatbot demo.',
                points: [
                    'Answers from your documents or website, on web chat or Telegram',
                    'Connects to your CRM, email and Google Sheets',
                    'Custom MCP server, so Claude or Cursor can run your product',
                ],
                price: '$150',
            },
            {
                title: 'CRM and sales automation',
                lead: 'A CRM that follows up for you, so leads stop getting lost.',
                points: [
                    'Setup, pipeline and import of your contacts',
                    'Follow-ups by email, WhatsApp and Telegram, with lead scoring',
                    'Site forms, payments and ads connected, with reports',
                ],
                price: '$120',
            },
            {
                title: 'SEO',
                lead: 'Traffic from Google, measured against real search volume.',
                points: [
                    'Technical audit and a prioritized fix list from Search Console data',
                    'Keyword research, then articles written for people',
                    'Indexing, internal linking and outreach to relevant sites',
                ],
                price: '$100',
            },
            {
                title: 'Google Ads and Meta ads',
                lead: 'Campaigns managed against the number that matters: return on spend.',
                points: [
                    'Account structure, creatives and conversion tracking',
                    'Budget, bids and audiences tuned against ROAS',
                    'A weekly report in plain numbers',
                ],
                price: null,
            },
            {
                title: 'Social media and X growth',
                lead: 'Organic only: no bots, no bought followers, no engagement pods.',
                points: [
                    'Profile review, content plan and daily posting',
                    'Daily engagement and community building',
                    'Short AI-made videos for Reels, TikTok and Shorts',
                ],
                price: '$100',
                monthly: true,
            },
            {
                title: 'Web software and MVP',
                lead: 'Web apps, dashboards, APIs and the first version of a SaaS.',
                points: [
                    'C# / .NET, React and Next.js, PostgreSQL, mobile with React Native',
                    'Deployed on your server or mine, with CI and backups',
                    'Source code and a handover walkthrough are yours',
                ],
                price: null,
            },
        ] as (Service & { monthly?: boolean })[],
    },
    work: {
        label: 'Proof',
        seo: {
            title: 'SEO: 932 to 12,434 Google clicks a month in three months',
            body: 'The organic Google traffic of my own portfolio of sites, not client work. I did the technical SEO, the keyword research from real search volume, the content and the indexing myself, with my own tooling. This is the method I sell.',
            unit: 'Google clicks per month',
            source: 'Source: Google Search Console, 2026.',
            months: ['Aug', 'Sep', 'Oct', 'Nov'],
        },
        ads: {
            title: 'Ads',
            body: 'In a single month I managed about 131,000 TL of ad budget on one of my own products. The September return on ad spend (ROAS) was 2.28.',
        },
        productsLabel: 'My own products',
        productsBody: 'Everything I sell is something I run myself.',
        pinlyx: {
            meta: 'Own SaaS · 2025 – now',
            proves: 'CRM, automation, MCP',
            desc: 'Omnichannel AI CRM. One inbox for WhatsApp, Instagram, Telegram, Messenger, X and email, with contacts, a deal pipeline, automated follow-ups and AI agents that flag the leads worth a call. It ships its own MCP server.',
            stats: [
                ['.NET 8', 'ASP.NET Core, EF Core, PostgreSQL, Redis'],
                ['~790', 'NUnit tests'],
                ['277 s → 15 ms', 'search over 1.79M companies'],
            ],
            notesTitle: 'Engineering notes',
            notes: [
                {
                    title: 'A 1.79M-row search, from 277 s to 15 ms',
                    body: 'Querying the remote Overture Maps parquet on S3 did not stream: 2.5 GB of RAM and zero rows after fifteen minutes. Importing a country extract into PostgreSQL with DuckDB, joined province by province, brought the same query down to 15 milliseconds. On the way: Overture ships 109 province rows for Türkiye instead of 81, and real company names contain lone surrogates that abort an Npgsql binary COPY unless they are sanitised first.',
                },
                {
                    title: 'One deployable, a few services around it',
                    body: 'A modular monolith, not microservices: one API with a panel, a landing site, a health monitor and a desktop agent deployed beside it. For a single maintainer that was the cheaper correct answer, and the seams are where I would split it if the team grew.',
                },
                {
                    title: 'The CRM as tools for language models',
                    body: 'An MCP server exposes the CRM to Claude, Cursor and ChatGPT: read and answer conversations, move deals, schedule posts. Published on npm next to the .NET SDK, both MIT.',
                },
            ],
        },
        combup: {
            meta: 'Own app · 2026 – now',
            proves: 'AI assistant, mobile',
            desc: 'AI stylist app on the App Store and Google Play in 10 countries. Describe what you need and an assistant on the Claude Agent SDK builds outfits from in-stock products with live prices. Python and PostgreSQL crawl hundreds of stores; the app is React Native.',
        },
        klakix: {
            meta: 'Own product · 2026 – now',
            proves: 'AI video, MCP',
            desc: 'AI video studio in the browser: type a scene or upload a photo and get a short video, with several video models behind one account. It has an MCP server so Claude, ChatGPT or Cursor can generate media, and a Blender add-on, both open source.',
            alt: 'Klakix home page: Create videos with AI',
        },
        visit: 'Visit',
    },
    process: {
        label: 'How we work',
        steps: [
            { title: 'You describe the problem', text: 'On WhatsApp or through the form. A few sentences are enough. If it is not something I can do well, I say so.' },
            { title: 'I send a scope and a fixed price', text: 'What gets built, what you receive and by when, in writing, before anything starts.' },
            { title: 'I build it, you see it early', text: 'Working pieces as they are done, not one reveal at the end. You can change direction while it is cheap.' },
            { title: 'Handover', text: 'Source code, deployment and a short video walkthrough. Monthly support afterwards if you want it, never as a requirement.' },
        ],
    },
    faq: {
        label: 'Questions',
        items: [
            {
                q: 'How much does it cost?',
                a: 'Packages start at $150 for an AI assistant, $120 for CRM setup, $100 for an SEO audit and $100 a month for X growth. Google and Meta ads management and web software are quoted after a short conversation. Whatever the service, you get one fixed price for a written scope.',
            },
            {
                q: 'Who does the work?',
                a: 'I do, Emirhan Güven. Güven Yazılım is my own company, not an agency, so the person you talk to is the person who writes the code and runs the campaigns.',
            },
            {
                q: 'Which AI models do you use, and who owns the result?',
                a: 'Claude or OpenAI, your choice, on your own API key. The source code, the deployment and the accounts are yours at handover.',
            },
            {
                q: 'Do you guarantee rankings or returns?',
                a: 'No, and be wary of anyone who does. What I can show is my own numbers above, and I report yours in the same plain way, every month.',
            },
            {
                q: 'Where are you, and which languages do you work in?',
                a: 'Istanbul. I work remotely with businesses in Türkiye and abroad, in Turkish and English.',
            },
        ],
    },
    oss: { label: 'Open source', more: 'All repositories' },
    exp: {
        label: 'Background',
        intro: 'Full stack developer. C# / .NET and React since 2018.',
        open: 'I am also open to full-time full stack and backend roles.',
        cv: 'Résumé',
        items: [
            { years: '2025 – now', role: 'Founder', org: 'Güven Yazılım', text: 'Pinlyx, Combup and Klakix, plus the services above.' },
            { years: '2018 – 2024', role: 'Freelance Full Stack Developer', org: '', text: 'Custom CRM and automation tools, API integrations and databases for 10+ clients, from requirements to deployment.' },
            { years: '2021 – 2022', role: 'Web Development Intern', org: 'Elmas İnşaat', text: 'Corporate website, SEO and front end load times.' },
            { years: '2021', role: 'Game Development Instructor', org: 'Kozmos Yazılım Anadolu Lisesi', text: 'Taught C# and OOP to high school students.' },
        ],
        edu: { years: '2025', role: 'Associate Degree, Computer Programming', org: 'Istanbul Aydın University' },
        stack: 'Stack',
    },
    contact: {
        label: 'Contact',
        title: 'Tell me about your project.',
        body: 'WhatsApp is the fastest way. Or send the form and I will answer by email.',
        whatsapp: 'Message on WhatsApp',
        or: 'or by email',
        copy: 'Copy',
        copied: 'Copied',
        name: 'Name',
        email: 'Email',
        message: 'Message',
        send: 'Send message',
        sending: 'Sending…',
        sent: 'Thanks, I will get back to you soon.',
        error: 'Something went wrong. Please email me directly.',
        verify: 'Complete the check above to send.',
    },
    footer: { local: 'Istanbul', rights: 'Güven Yazılım · Emirhan Güven' },
};

const tr: typeof en = {
    meta: {
        title: 'Güven Yazılım · Yapay zekâ asistanı, CRM otomasyonu ve SEO',
        description:
            'Güven Yazılım, İstanbul’da tek kişilik bir stüdyo. Küçük işletmeler için yapay zekâ asistanı ve MCP sunucusu, CRM otomasyonu, SEO, Google ve Meta reklam yönetimi, X büyütme ve web yazılım. Net kapsam, sabit fiyat.',
    },
    nav: { services: 'Hizmetler', work: 'Kanıt', process: 'Süreç', about: 'Geçmiş', contact: 'İletişim' },
    hero: {
        status: 'Yeni projelere açığım',
        lead: 'Küçük işletmeler için yapay zekâ asistanları, CRM otomasyonu ve trafik getiren SEO kuruyorum.',
        body: "Güven Yazılım, İstanbul'da Emirhan Güven'in yürüttüğü tek kişilik bir stüdyo. Net kapsam, sabit fiyat, sonunda çalışan bir sistem. Her gün kendi ürünlerimde kullandığım araçlarla çalışıyorum: Pinlyx, Combup ve Klakix.",
        whatsapp: "WhatsApp'tan yaz",
        project: 'Projeni anlat',
        whatsappText: "Merhaba, eguven.dev üzerinden ulaşıyorum. Bir proje hakkında konuşmak istiyorum.",
    },
    services: {
        label: 'Hizmetler',
        from: 'başlangıç',
        perMonth: '/ ay',
        quote: 'Teklif al',
        note: 'Fiyatlar tanımlı bir kapsamın başlangıç noktasıdır. İş başlamadan önce kapsamı ve toplam tutarı netleştiririm.',
        items: [
            {
                title: 'Yapay zekâ asistanı ve MCP',
                lead: 'Sohbet botu gösterisi değil, gerçekten iş gören bir asistan.',
                points: [
                    'Belgelerinden ya da sitenden cevap verir; web sohbeti veya Telegram üzerinden',
                    'CRM, e-posta ve Google E-Tablolar ile bağlanır',
                    'Özel MCP sunucusu: Claude ya da Cursor ürününü yönetebilir',
                ],
                price: '1.500 TL',
            },
            {
                title: 'CRM ve satış otomasyonu',
                lead: 'Takibi kendisi yapan bir CRM; müşteri adayları kaybolmaz.',
                points: [
                    'Kurulum, satış hattı ve müşteri aktarımı',
                    'E-posta, WhatsApp ve Telegram ile takip mesajları, aday puanlama',
                    'Site formu, ödeme ve reklam entegrasyonu, raporlar',
                ],
                price: '1.500 TL',
            },
            {
                title: 'SEO',
                lead: 'Gerçek arama hacmine göre ölçülen Google trafiği.',
                points: [
                    "Search Console verisinden teknik denetim ve öncelikli düzeltme listesi",
                    'Anahtar kelime araştırması, sonra insanlar için yazılmış makaleler',
                    'Dizine aldırma, iç linkleme ve ilgili sitelere tanıtım',
                ],
                price: '2.000 TL',
            },
            {
                title: 'Google Ads ve Meta reklam yönetimi',
                lead: 'Kampanyalar önemli rakama göre yönetilir: harcamanın getirisi.',
                points: [
                    'Hesap yapısı, reklam görselleri ve dönüşüm takibi',
                    'Bütçe, teklif ve kitleler ROAS’a göre ayarlanır',
                    'Sade rakamlarla haftalık rapor',
                ],
                price: null,
            },
            {
                title: 'Sosyal medya ve X büyütme',
                lead: 'Yalnızca organik: bot yok, satın alınmış takipçi yok, etkileşim grubu yok.',
                points: [
                    'Profil analizi, içerik planı ve düzenli paylaşım',
                    'Günlük etkileşim ve topluluk yönetimi',
                    'Reels, TikTok ve Shorts için kısa yapay zekâ videoları',
                ],
                price: '1.500 TL',
                monthly: true,
            },
            {
                title: 'Web yazılım ve MVP',
                lead: 'Web uygulaması, panel, API ve bir SaaS’ın ilk sürümü.',
                points: [
                    'C# / .NET, React ve Next.js, PostgreSQL; mobil için React Native',
                    'Senin ya da benim sunucumda yayın, CI ve yedekleme',
                    'Kaynak kodu ve devir anlatımı sana ait',
                ],
                price: null,
            },
        ] as (Service & { monthly?: boolean })[],
    },
    work: {
        label: 'Kanıt',
        seo: {
            title: 'SEO: üç ayda aylık 932’den 12.434 Google tıklamasına',
            body: 'Kendi site portföyümün organik Google trafiği, müşteri işi değil. Teknik SEO’yu, gerçek arama hacmine dayalı anahtar kelime araştırmasını, içeriği ve dizine aldırmayı kendi araçlarımla kendim yaptım. Sattığım yöntem bu.',
            unit: 'aylık Google tıklaması',
            source: 'Kaynak: Google Search Console, 2026.',
            months: ['Ağu', 'Eyl', 'Eki', 'Kas'],
        },
        ads: {
            title: 'Reklam',
            body: 'Kendi ürünlerimden birinde tek ayda yaklaşık 131 bin TL reklam bütçesi yönettim. Eylül ayı reklam harcaması getirisi (ROAS) 2,28 oldu.',
        },
        productsLabel: 'Kendi ürünlerim',
        productsBody: 'Sattığım her şeyi önce kendim işletiyorum.',
        pinlyx: {
            meta: 'Kendi SaaS ürünüm · 2025 – şimdi',
            proves: 'CRM, otomasyon, MCP',
            desc: 'Çok kanallı yapay zekâ CRM. WhatsApp, Instagram, Telegram, Messenger, X ve e-posta tek gelen kutusunda; kişiler, satış hattı, otomatik takip mesajları ve aranmaya değer müşteri adaylarını işaretleyen yapay zekâ ajanları. Kendi MCP sunucusu var.',
            stats: [
                ['.NET 8', 'ASP.NET Core, EF Core, PostgreSQL, Redis'],
                ['~790', 'NUnit testi'],
                ['277 sn → 15 ms', '1,79 milyon firmada arama'],
            ],
            notesTitle: 'Mühendislik notları',
            notes: [
                {
                    title: '1,79 milyon satırlık arama: 277 sn’den 15 ms’ye',
                    body: "S3'teki uzak Overture Maps parquet dosyasını doğrudan sorgulamak akış vermedi: 2,5 GB RAM ve on beş dakikada sıfır satır. Ülke çıktısını DuckDB ile il il birleştirip PostgreSQL'e aktarmak aynı sorguyu 15 milisaniyeye indirdi. Yol boyunca çıkanlar: Overture Türkiye için 81 değil 109 il satırı veriyor, gerçek firma adlarındaki eşsiz vekil karakterler de temizlenmeden Npgsql binary COPY işlemini durduruyor.",
                },
                {
                    title: 'Tek dağıtım, etrafında birkaç servis',
                    body: 'Mikroservis değil, modüler monolit: tek API ve yanında panel, tanıtım sitesi, sağlık izleyici ve masaüstü ajanı. Tek geliştirici için daha ucuz olan doğru cevap buydu; ekip büyürse nereden bölüneceği de belli.',
                },
                {
                    title: 'CRM, dil modelleri için araç olarak',
                    body: "MCP sunucusu CRM'i Claude, Cursor ve ChatGPT'ye açıyor: konuşmaları okuyup yanıtlamak, fırsatları taşımak, gönderi planlamak. .NET SDK ile birlikte npm'de, ikisi de MIT.",
                },
            ],
        },
        combup: {
            meta: 'Kendi uygulamam · 2026 – şimdi',
            proves: 'Yapay zekâ asistanı, mobil',
            desc: "App Store ve Google Play'de 10 ülkede yayında olan yapay zekâ stil asistanı. Ne aradığını yazıyorsun, Claude Agent SDK üzerindeki asistan stokta olan ürünlerden canlı fiyatlarla kombin kuruyor. Python ve PostgreSQL yüzlerce mağazayı tarıyor; uygulama React Native.",
        },
        klakix: {
            meta: 'Kendi ürünüm · 2026 – şimdi',
            proves: 'Yapay zekâ video, MCP',
            desc: "Tarayıcıdan çalışan yapay zekâ video stüdyosu: bir sahneyi yaz ya da fotoğraf yükle, kısa video al; birden fazla video modeli tek hesapta. Claude, ChatGPT ya da Cursor'un medya üretebilmesi için bir MCP sunucusu ve bir Blender eklentisi var, ikisi de açık kaynak.",
            alt: 'Klakix ana sayfası: Yapay zekâ ile video üret',
        },
        visit: 'Siteye git',
    },
    process: {
        label: 'Nasıl çalışıyoruz',
        steps: [
            { title: 'Sen sorunu anlatırsın', text: "WhatsApp'tan ya da formdan. Birkaç cümle yeter. İyi yapamayacağım bir iş ise bunu söylerim." },
            { title: 'Ben kapsam ve sabit fiyat gönderirim', text: 'Ne yapılacak, sen ne alacaksın, ne zamana kadar; iş başlamadan, yazılı olarak.' },
            { title: 'Ben yaparım, sen erken görürsün', text: 'Parçalar bittikçe çalışan hâliyle gösteririm, sonda tek bir açılış yok. Yön değişikliği ucuzken yapılabilir.' },
            { title: 'Teslim', text: 'Kaynak kod, kurulum ve kısa bir video anlatım. İstersen sonrasında aylık destek; hiçbir zaman zorunlu değil.' },
        ],
    },
    faq: {
        label: 'Sorular',
        items: [
            {
                q: 'Ne kadar tutar?',
                a: "Paketler yapay zekâ asistanı için 1.500 TL, CRM kurulumu için 1.500 TL, SEO denetimi için 2.000 TL ve X büyütme için aylık 1.500 TL'den başlıyor. Google ve Meta reklam yönetimi ile web yazılım kısa bir görüşmeden sonra teklif edilir. Hangi hizmet olursa olsun, yazılı bir kapsam için tek bir sabit fiyat alırsın.",
            },
            {
                q: 'İşi kim yapıyor?',
                a: 'Ben, Emirhan Güven. Güven Yazılım benim kendi şirketim, ajans değil; yani konuştuğun kişi kodu yazan ve kampanyaları yöneten kişi.',
            },
            {
                q: 'Hangi yapay zekâ modellerini kullanıyorsun, sonuç kimin?',
                a: 'Claude ya da OpenAI, sen seç; kendi API anahtarınla. Teslimde kaynak kod, kurulum ve hesaplar sana ait.',
            },
            {
                q: 'Sıralama ya da getiri garantisi veriyor musun?',
                a: 'Hayır; garanti verenlere de temkinli yaklaş. Gösterebildiğim şey yukarıdaki kendi rakamlarım, seninkini de her ay aynı sadelikte raporlarım.',
            },
            {
                q: 'Neredesin, hangi dilde çalışıyorsun?',
                a: "İstanbul'dayım. Türkiye'deki ve yurt dışındaki işletmelerle uzaktan, Türkçe ve İngilizce çalışıyorum.",
            },
        ],
    },
    oss: { label: 'Açık kaynak', more: 'Tüm depolar' },
    exp: {
        label: 'Geçmiş',
        intro: "Full stack geliştirici. 2018'den beri C# / .NET ve React.",
        open: 'Tam zamanlı full stack ve backend rollerine de açığım.',
        cv: 'Özgeçmiş',
        items: [
            { years: '2025 – şimdi', role: 'Kurucu', org: 'Güven Yazılım', text: 'Pinlyx, Combup ve Klakix, ayrıca yukarıdaki hizmetler.' },
            { years: '2018 – 2024', role: 'Serbest Full Stack Developer', org: '', text: '10+ müşteri için özel CRM ve otomasyon araçları, API entegrasyonları ve veritabanları; ihtiyaç toplantısından canlıya.' },
            { years: '2021 – 2022', role: 'Web Geliştirme Stajyeri', org: 'Elmas İnşaat', text: 'Kurumsal site, SEO ve ön yüz yükleme süreleri.' },
            { years: '2021', role: 'Oyun Geliştirme Eğitmeni', org: 'Kozmos Yazılım Anadolu Lisesi', text: 'Lise öğrencilerine C# ve nesne yönelimli programlama.' },
        ],
        edu: { years: '2025', role: 'Önlisans, Bilgisayar Programcılığı', org: 'İstanbul Aydın Üniversitesi' },
        stack: 'Teknolojiler',
    },
    contact: {
        label: 'İletişim',
        title: 'Projeni anlat.',
        body: "En hızlısı WhatsApp. İstersen formu doldur, e-postayla dönerim.",
        whatsapp: "WhatsApp'tan yaz",
        or: 'ya da e-postayla',
        copy: 'Kopyala',
        copied: 'Kopyalandı',
        name: 'Ad',
        email: 'E-posta',
        message: 'Mesaj',
        send: 'Mesajı gönder',
        sending: 'Gönderiliyor…',
        sent: 'Teşekkürler, en kısa sürede dönüş yapacağım.',
        error: 'Bir sorun çıktı. Lütfen doğrudan e-posta gönder.',
        verify: 'Göndermek için yukarıdaki doğrulamayı tamamla.',
    },
    footer: { local: 'İstanbul', rights: 'Güven Yazılım · Emirhan Güven' },
};

export const COPY = { en, tr };
export type Copy = typeof en;
