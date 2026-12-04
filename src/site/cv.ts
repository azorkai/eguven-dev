/* The résumé page (/cv, /tr/cv). Facts follow the PDF in public/emirhan-guven-cv.pdf. */
import type { Lang } from './types';

export type CvCopy = {
    title: string;
    description: string;
    h1: string;
    role: string;
    answer: string;
    open: string;
    pdf: string;
    labels: { experience: string; projects: string; skills: string; oss: string; education: string; more: string; services: string };
    experience: { years: string; role: string; org: string; href?: string; points: string[] }[];
    projects: { years: string; name: string; href: string; text: string }[];
    skills: [string, string][];
    education: { years: string; degree: string; school: string };
    more: [string, string][];
    servicesText: string;
};

const en: CvCopy = {
    title: 'Emirhan Güven, Full Stack Developer (.NET, React): CV',
    description:
        'CV of Emirhan Güven, full stack developer in Istanbul. C# / .NET and React since 2018, builder of Pinlyx and Combup. Open to full-time full stack and backend roles.',
    h1: 'Emirhan Güven: Full Stack Developer, .NET and React',
    role: 'Full Stack Developer · Istanbul, Türkiye',
    answer:
        'Emirhan Güven is a full stack developer in Istanbul who has built with C# / .NET and React since 2018. He designed, built and runs Pinlyx, an omnichannel AI CRM with paying customers, and Combup, an AI stylist app live in 10 countries.',
    open: 'Open to full-time full stack and backend roles in a product team: on-site in Istanbul, hybrid or remote.',
    pdf: 'Download CV (PDF)',
    labels: {
        experience: 'Experience',
        projects: 'Selected projects',
        skills: 'Technical skills',
        oss: 'Open source',
        education: 'Education',
        more: 'Additional',
        services: 'Freelance and project work',
    },
    experience: [
        {
            years: '2025 – present',
            role: 'Founder and Full Stack Developer',
            org: 'Pinlyx (own SaaS product), Güven Yazılım',
            href: 'https://pinlyx.com',
            points: [
                'Designed, built and run Pinlyx in production; it has its first paying customers.',
                'Omnichannel CRM: one inbox for Telegram, WhatsApp, Instagram, Messenger, X and email, with contacts, a deal pipeline, automated follow-ups and website live chat.',
                'AI agents and lead scoring on the Anthropic and OpenAI APIs that read incoming messages, detect intent and flag the leads worth a call.',
                'ASP.NET Core (.NET 8) and Entity Framework Core on PostgreSQL and Redis, SignalR for real-time chat, about 790 NUnit tests. Docker, Traefik and GitHub Actions on a Linux server.',
                'Next.js and React 19 web panel, with React Native (Expo) mobile, Electron desktop and Chrome extension clients.',
                'Public REST API, .NET SDK and an MCP server (Node.js, TypeScript) on npm.',
                'Cut a business search over 1.79 million companies from 277 seconds to 15 ms by replacing a remote S3 parquet query with a DuckDB import into PostgreSQL.',
            ],
        },
        {
            years: '2018 – 2024',
            role: 'Freelance Full Stack Developer',
            org: 'Self-employed',
            points: [
                'Built custom CRM and automation tools for clients across several industries.',
                'Wrote API integrations, designed databases and automated manual office work with C# and Python.',
                'Delivered 10+ client projects end to end, from requirements meetings to deployment.',
            ],
        },
        {
            years: '2021 – 2022',
            role: 'Web Development Intern',
            org: 'Elmas İnşaat',
            points: ['Maintained the corporate website, did the SEO work and improved front end load times.'],
        },
        {
            years: '2021',
            role: 'Game Development Instructor',
            org: 'Kozmos Yazılım Anadolu Lisesi, Istanbul',
            points: ['Taught C# and object oriented programming to high school students and supervised their 2D game projects.'],
        },
    ],
    projects: [
        {
            years: '2026 – present',
            name: 'Combup, AI stylist app',
            href: 'https://combup.com',
            text: 'Live on the App Store and Google Play in 10 countries (500+ installs on Android). The assistant, on the Claude Agent SDK, builds outfits from in-stock products with live prices. Virtual try-on, price history and alerts. Python (FastAPI) and PostgreSQL crawl hundreds of fashion stores; the app is React Native (Expo).',
        },
        {
            years: '2026 – present',
            name: 'Klakix, AI video studio',
            href: 'https://klakix.com',
            text: 'Browser-based AI video studio: text or photo to video with several video models in one account. Ships an MCP server (MIT, npm and PyPI) and a Blender add-on (GPL-3.0), both open source.',
        },
    ],
    skills: [
        ['Backend', 'C#, .NET 8, ASP.NET Core, Web API, Entity Framework Core, SignalR, Node.js (TypeScript), Python (FastAPI), PHP'],
        ['Frontend', 'React 19, Next.js, TypeScript, JavaScript, Tailwind CSS, React Native (Expo), Electron'],
        ['Databases', 'PostgreSQL, Redis, MySQL, DuckDB; familiar with SQL Server'],
        ['DevOps', 'Docker, Docker Compose, Traefik, GitHub Actions, Linux (Hetzner)'],
        ['Testing', 'NUnit, pytest, Vitest, Playwright'],
        ['AI', 'Anthropic API, Claude Agent SDK, OpenAI API, MCP servers, AI coding agents (Claude Code, Codex, Cursor)'],
        ['Practices', 'REST APIs, webhooks, multi-tenant SaaS, background jobs, OOP and SOLID, CI/CD'],
    ],
    education: { years: '2025', degree: 'Associate Degree, Computer Programming', school: 'Istanbul Aydın University' },
    more: [
        ['Languages', 'Turkish (native), English (professional working proficiency)'],
        ['Location', 'Istanbul. Open to on-site, hybrid and remote roles.'],
        ['Military service', 'Deferred until 2028'],
    ],
    servicesText: 'I also take on fixed-price projects through Güven Yazılım: AI agents, CRM automation, SEO, ads and web software.',
};

const tr: CvCopy = {
    title: 'Emirhan Güven özgeçmiş: Full Stack Geliştirici (.NET, React)',
    description:
        'Emirhan Güven, İstanbul’da full stack geliştirici. 2018’den beri C# / .NET ve React; Pinlyx ve Combup’ı geliştirdi. Tam zamanlı full stack ve backend rollerine açık.',
    h1: 'Emirhan Güven: Full Stack Geliştirici, .NET ve React',
    role: 'Full Stack Geliştirici · İstanbul',
    answer:
        'Emirhan Güven, 2018’den beri C# / .NET ve React ile çalışan, İstanbul’da yaşayan bir full stack geliştirici. Ödeme yapan müşterileri olan çok kanallı yapay zekâ CRM’i Pinlyx’i ve 10 ülkede yayındaki yapay zekâ stil asistanı Combup’ı tasarlayıp geliştirdi ve işletiyor.',
    open: 'Bir ürün ekibinde tam zamanlı full stack ya da backend rollerine açığım: İstanbul’da ofisten, hibrit ya da uzaktan.',
    pdf: 'Özgeçmişi indir (PDF)',
    labels: {
        experience: 'Deneyim',
        projects: 'Seçili projeler',
        skills: 'Teknik beceriler',
        oss: 'Açık kaynak',
        education: 'Eğitim',
        more: 'Diğer',
        services: 'Serbest ve proje bazlı işler',
    },
    experience: [
        {
            years: '2025 – şimdi',
            role: 'Kurucu ve Full Stack Geliştirici',
            org: 'Pinlyx (kendi SaaS ürünüm), Güven Yazılım',
            href: 'https://pinlyx.com',
            points: [
                'Pinlyx’i tasarladım, geliştirdim ve canlıda işletiyorum; ilk ödeme yapan müşterileri var.',
                'Çok kanallı CRM: Telegram, WhatsApp, Instagram, Messenger, X ve e-posta tek gelen kutusunda; kişiler, satış hattı, otomatik takip mesajları ve site canlı sohbeti.',
                'Anthropic ve OpenAI API’leri üzerinde gelen mesajları okuyup niyeti anlayan ve aranmaya değer müşteri adaylarını işaretleyen yapay zekâ ajanları ve aday puanlama.',
                'PostgreSQL ve Redis üzerinde ASP.NET Core (.NET 8) ve Entity Framework Core, gerçek zamanlı sohbet için SignalR, yaklaşık 790 NUnit testi. Linux sunucuda Docker, Traefik ve GitHub Actions.',
                'Next.js ve React 19 web paneli; React Native (Expo) mobil, Electron masaüstü ve Chrome eklentisi istemcileri.',
                'Herkese açık REST API, .NET SDK ve npm’de bir MCP sunucusu (Node.js, TypeScript).',
                '1,79 milyon firmalık bir aramayı, uzak S3 parquet sorgusunu DuckDB ile PostgreSQL’e aktarımla değiştirerek 277 saniyeden 15 milisaniyeye indirdim.',
            ],
        },
        {
            years: '2018 – 2024',
            role: 'Serbest Full Stack Geliştirici',
            org: 'Serbest',
            points: [
                'Farklı sektörlerdeki müşteriler için özel CRM ve otomasyon araçları geliştirdim.',
                'API entegrasyonları yazdım, veritabanları tasarladım, C# ve Python ile elle yapılan ofis işlerini otomatikleştirdim.',
                '10’dan fazla müşteri projesini ihtiyaç toplantısından canlıya kadar uçtan uca teslim ettim.',
            ],
        },
        {
            years: '2021 – 2022',
            role: 'Web Geliştirme Stajyeri',
            org: 'Elmas İnşaat',
            points: ['Kurumsal sitenin bakımını, SEO çalışmasını ve ön yüz yükleme sürelerinin iyileştirilmesini yaptım.'],
        },
        {
            years: '2021',
            role: 'Oyun Geliştirme Eğitmeni',
            org: 'Kozmos Yazılım Anadolu Lisesi, İstanbul',
            points: ['Lise öğrencilerine C# ve nesne yönelimli programlama öğrettim, 2D oyun projelerini yönettim.'],
        },
    ],
    projects: [
        {
            years: '2026 – şimdi',
            name: 'Combup, yapay zekâ stil asistanı',
            href: 'https://combup.com',
            text: 'App Store ve Google Play’de 10 ülkede yayında (Android’de 500+ kurulum). Claude Agent SDK üzerindeki asistan, stoktaki ürünlerden canlı fiyatlarla kombin kuruyor. Sanal deneme, fiyat geçmişi ve alarmlar. Python (FastAPI) ve PostgreSQL yüzlerce moda mağazasını tarıyor; uygulama React Native (Expo).',
        },
        {
            years: '2026 – şimdi',
            name: 'Klakix, yapay zekâ video stüdyosu',
            href: 'https://klakix.com',
            text: 'Tarayıcıda çalışan yapay zekâ video stüdyosu: yazıdan ya da fotoğraftan video, birden fazla video modeli tek hesapta. Açık kaynak bir MCP sunucusu (MIT, npm ve PyPI) ve Blender eklentisi (GPL-3.0) var.',
        },
    ],
    skills: [
        ['Backend', 'C#, .NET 8, ASP.NET Core, Web API, Entity Framework Core, SignalR, Node.js (TypeScript), Python (FastAPI), PHP'],
        ['Frontend', 'React 19, Next.js, TypeScript, JavaScript, Tailwind CSS, React Native (Expo), Electron'],
        ['Veritabanı', 'PostgreSQL, Redis, MySQL, DuckDB; SQL Server’ı da biliyorum'],
        ['DevOps', 'Docker, Docker Compose, Traefik, GitHub Actions, Linux (Hetzner)'],
        ['Test', 'NUnit, pytest, Vitest, Playwright'],
        ['Yapay zekâ', 'Anthropic API, Claude Agent SDK, OpenAI API, MCP sunucuları, yapay zekâ kodlama ajanları (Claude Code, Codex, Cursor)'],
        ['Yöntem', 'REST API, webhook, çok kiracılı SaaS, arka plan işleri, OOP ve SOLID, CI/CD'],
    ],
    education: { years: '2025', degree: 'Önlisans, Bilgisayar Programcılığı', school: 'İstanbul Aydın Üniversitesi' },
    more: [
        ['Diller', 'Türkçe (ana dil), İngilizce (profesyonel çalışma düzeyi)'],
        ['Konum', 'İstanbul. Ofisten, hibrit ve uzaktan çalışmaya açığım.'],
        ['Askerlik', '2028’e kadar tecilli'],
    ],
    servicesText: 'Güven Yazılım üzerinden sabit fiyatlı projeler de alıyorum: yapay zekâ ajanları, CRM otomasyonu, SEO, reklam yönetimi ve web yazılım.',
};

export const CV: Record<Lang, CvCopy> = { en, tr };
