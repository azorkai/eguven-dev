/* Everything the page says, in both languages. Facts follow the CV
   (Downloads/İŞ BAŞVURU, 2026-11). No numbers here that the CV does not carry. */

export type Lang = 'en' | 'tr';

export const LINKS = {
    email: 'contact@eguven.dev',
    github: 'https://github.com/azorkai',
    linkedin: 'https://www.linkedin.com/in/eguvendev/',
    x: 'https://x.com/e_guvenn',
    cv: '/emirhan-guven-cv.pdf',
    pinlyx: 'https://pinlyx.com',
    combup: 'https://combup.com',
};

export type Repo = { name: string; href: string; lang: string; desc: Record<Lang, string> };

export const REPOS: Repo[] = [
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
        name: 'pinlyx-mcp',
        href: 'https://github.com/Pinlyx/pinlyx-mcp',
        lang: 'TypeScript',
        desc: {
            en: 'MCP server for Pinlyx: answer customer DMs and manage deals from any MCP client.',
            tr: "Pinlyx için MCP sunucusu: müşteri mesajlarını ve fırsatları herhangi bir MCP istemcisinden yönet.",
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

const en = {
    nav: { work: 'Work', oss: 'Open source', experience: 'Experience', contact: 'Contact' },
    hero: {
        role: 'Full Stack Developer · .NET & React',
        lead: 'I take products from the database schema to the deployment, and then keep them running.',
        body: 'Building with C# / .NET and React since 2018. Today I build and run two products of my own, Pinlyx and Combup, on servers I administer myself. I use AI coding agents every day and own the architecture, the code review and production.',
        open: 'Open to full stack and backend roles',
        cv: 'Résumé',
    },
    work: {
        label: 'Selected work',
        pinlyx: {
            meta: 'Own SaaS · 2025 – now',
            desc: 'Omnichannel AI CRM. One inbox for WhatsApp, Instagram, Telegram, Messenger, X and email, with contacts, a deal pipeline, automated follow-ups and website live chat. AI agents read incoming messages and flag the leads worth a call.',
            stats: [
                ['.NET 8', 'ASP.NET Core, EF Core, PostgreSQL, Redis'],
                ['~790', 'NUnit tests'],
                ['277 s → 15 ms', 'search over 1.79M companies'],
            ],
            built: 'Next.js / React 19 panel with React Native, Electron and Chrome extension clients. Public REST API, a .NET SDK and an MCP server on npm. Shipped with Docker, Traefik and GitHub Actions. First paying customers.',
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
            desc: 'AI stylist app, live on the App Store and Google Play in 10 countries. Describe what you need and the assistant builds outfits from in-stock products with live prices.',
            built: 'Python (FastAPI) and PostgreSQL crawling hundreds of fashion stores, an assistant on the Claude Agent SDK, virtual try-on, price history and alerts, in a React Native (Expo) app. 500+ installs on Android.',
        },
        visit: 'Visit',
    },
    oss: { label: 'Open source', more: 'All repositories' },
    exp: {
        label: 'Experience',
        items: [
            { years: '2025 – now', role: 'Full Stack Developer', org: 'Pinlyx (own product)', text: 'Designed, built and run an omnichannel AI CRM in production.' },
            { years: '2018 – 2024', role: 'Freelance Full Stack Developer', org: '', text: 'Custom CRM and automation tools, API integrations and databases for 10+ clients, from requirements to deployment.' },
            { years: '2021 – 2022', role: 'Web Development Intern', org: 'Elmas İnşaat', text: 'Corporate website, SEO and front end load times.' },
            { years: '2021', role: 'Game Development Instructor', org: 'Kozmos Yazılım Anadolu Lisesi', text: 'Taught C# and OOP to high school students.' },
        ],
        edu: { years: '2025', role: 'Associate Degree, Computer Programming', org: 'Istanbul Aydın University' },
        stack: 'Stack',
    },
    contact: {
        label: 'Contact',
        title: "Let's build something.",
        body: 'Based in Istanbul. Open to on-site, hybrid and remote roles, and to project work. The fastest way to reach me is email.',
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
    footer: { local: 'Istanbul', rights: 'Emirhan Güven' },
};

const tr: typeof en = {
    nav: { work: 'İşler', oss: 'Açık kaynak', experience: 'Deneyim', contact: 'İletişim' },
    hero: {
        role: 'Full Stack Developer · .NET & React',
        lead: 'Ürünleri veritabanı şemasından canlıya kadar götürüyor, sonra ayakta tutuyorum.',
        body: "2018'den beri C# / .NET ve React ile geliştiriyorum. Bugün kendi iki ürünüm Pinlyx ve Combup'ı, kendi yönettiğim sunucularda geliştirip işletiyorum. Her gün yapay zekâ kodlama ajanlarıyla çalışıyorum; mimari, kod incelemesi ve canlı ortam bende.",
        open: 'Full stack ve backend rollerine açığım',
        cv: 'Özgeçmiş',
    },
    work: {
        label: 'Seçili işler',
        pinlyx: {
            meta: 'Kendi SaaS ürünüm · 2025 – şimdi',
            desc: 'Çok kanallı yapay zekâ CRM. WhatsApp, Instagram, Telegram, Messenger, X ve e-posta tek gelen kutusunda; kişiler, satış hattı, otomatik takip mesajları ve site içi canlı sohbet. Yapay zekâ ajanları gelen mesajları okuyup aranmaya değer müşteri adaylarını işaretliyor.',
            stats: [
                ['.NET 8', 'ASP.NET Core, EF Core, PostgreSQL, Redis'],
                ['~790', 'NUnit testi'],
                ['277 sn → 15 ms', '1,79 milyon firmada arama'],
            ],
            built: 'Next.js / React 19 panel; React Native, Electron ve Chrome eklentisi istemcileri. Açık REST API, .NET SDK ve npm üzerinde bir MCP sunucusu. Docker, Traefik ve GitHub Actions ile yayında. İlk ödeme yapan müşteriler geldi.',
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
            desc: "Yapay zekâ stil asistanı; App Store ve Google Play'de 10 ülkede yayında. Ne aradığını yazıyorsun, asistan stokta olan ürünlerden canlı fiyatlarla kombin kuruyor.",
            built: "Yüzlerce moda mağazasını tarayan Python (FastAPI) ve PostgreSQL arka uç, Claude Agent SDK üzerinde asistan, sanal deneme, fiyat geçmişi ve alarmlar; React Native (Expo) uygulama. Android'de 500+ kurulum.",
        },
        visit: 'Siteye git',
    },
    oss: { label: 'Açık kaynak', more: 'Tüm depolar' },
    exp: {
        label: 'Deneyim',
        items: [
            { years: '2025 – şimdi', role: 'Full Stack Developer', org: 'Pinlyx (kendi ürünüm)', text: 'Çok kanallı yapay zekâ CRM’i tasarladım, geliştirdim ve canlıda işletiyorum.' },
            { years: '2018 – 2024', role: 'Serbest Full Stack Developer', org: '', text: '10+ müşteri için özel CRM ve otomasyon araçları, API entegrasyonları ve veritabanları; ihtiyaç toplantısından canlıya.' },
            { years: '2021 – 2022', role: 'Web Geliştirme Stajyeri', org: 'Elmas İnşaat', text: 'Kurumsal site, SEO ve ön yüz yükleme süreleri.' },
            { years: '2021', role: 'Oyun Geliştirme Eğitmeni', org: 'Kozmos Yazılım Anadolu Lisesi', text: 'Lise öğrencilerine C# ve nesne yönelimli programlama.' },
        ],
        edu: { years: '2025', role: 'Önlisans, Bilgisayar Programcılığı', org: 'İstanbul Aydın Üniversitesi' },
        stack: 'Teknolojiler',
    },
    contact: {
        label: 'İletişim',
        title: 'Birlikte bir şey yapalım.',
        body: "İstanbul'dayım. Ofis, hibrit ve uzaktan rollere, ayrıca proje işlerine açığım. Bana en hızlı e-postayla ulaşırsın.",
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
    footer: { local: 'İstanbul', rights: 'Emirhan Güven' },
};

export const COPY = { en, tr };
export type Copy = typeof en;
