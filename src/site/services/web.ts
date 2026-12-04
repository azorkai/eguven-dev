import type { Service } from '../types';

export default {
    id: 'web',
    related: ['ai-agents', 'crm', 'seo'],
    en: {
        slug: 'saas-mvp-development',
        name: 'Web software and SaaS MVP development',
        serviceType: 'SaaS MVP and custom web application development',
        title: 'SaaS MVP and custom web application development',
        description:
            'Custom web app, admin panel, API and SaaS MVP development, plus React Native mobile. MVP from $900, SaaS product from $2,000, ongoing development $500 a month. One full stack developer, fixed scope in writing, source code yours.',
        h1: 'SaaS MVP development and custom web applications',
        answer:
            'SaaS MVP development and custom web application development for founders and small businesses: web apps, admin panels, APIs and React Native mobile, built by one full stack developer who runs his own SaaS. MVP from $900, SaaS product from $2,000, ongoing development $500 a month. The scope is written down after a scoping call and the price does not move.',
        intro: [
            'A first version fails in two ways: it takes so long that the money or the interest runs out, or it ships with so many features that nobody can tell what the product is for. Most of the work in MVP development is deciding what to leave out, then building the rest properly enough to charge for.',
            'I build web apps, admin panels, APIs and the first version of a SaaS, with React Native when you need mobile. The person you describe the idea to is the person who writes the code, deploys it and hands it over. I have built several products this way and still run them: Pinlyx, Combup, Klakix and Handles API.',
        ],
        cardLead: 'Web apps, dashboards, APIs and the first version of a SaaS.',
        forWho: {
            h2: 'Web app development: who this fits',
            fits: [
                'You are a founder with a product idea and want a working first version to put in front of real users.',
                'You run a business and need an internal tool, customer portal or admin panel that spreadsheets can no longer handle.',
                'You have an existing product and need a feature or an integration built by someone who reads code before changing it.',
                'You want to hire a full stack developer for a defined piece of work, without the cost of an agency or a full-time hire.',
                'You want the source code, the accounts and a handover, not a black box you rent.',
            ],
            notFit: [
                'You need several developers working in parallel for a tight deadline. That is a software company or a team, not one person.',
                'You need a 24/7 on-call engineering team. I offer monthly maintenance, not round-the-clock cover.',
                'You want a fixed price for a vague idea. I can write one only after the scope is clear, and I will help you get it clear.',
            ],
        },
        included: {
            h2: 'What custom web application development includes',
            items: [
                {
                    name: 'MVP scoping',
                    text: 'We narrow the idea to one main flow that proves the product, then write down what is in the first version and what is not. This is where the budget is won or lost.',
                },
                {
                    name: 'Web application and admin panel',
                    text: 'The user-facing app plus the panel you need to run it: manage users, see orders or content, fix problems without asking a developer.',
                },
                {
                    name: 'Sign-in and payments',
                    text: 'Account creation and login done properly, and payment integration when the product charges money, so the first customer can pay on day one.',
                },
                {
                    name: 'API and integrations',
                    text: 'A documented API for your own front end or for partners, and connections to the services you already use.',
                },
                {
                    name: 'Mobile with React Native',
                    text: 'When the product needs an app, React Native (Expo) shares logic with the web version and ships to the App Store and Google Play.',
                },
                {
                    name: 'Deployment, CI and backups',
                    text: 'Docker-based deployment on your server or mine, a build pipeline that runs tests before each release, and backups with a restore test.',
                },
                {
                    name: 'Handover',
                    text: 'Source code, setup documentation and a short video walkthrough. The code and the accounts are yours at delivery.',
                },
            ],
        },
        process: {
            h2: 'How an MVP gets built, step by step',
            steps: [
                {
                    title: 'You describe the idea and who will use it',
                    text: 'On WhatsApp or through the form. A few sentences are enough. If it is not something I can build well, I say so early.',
                },
                {
                    title: 'Scoping call, then a written scope and fixed price',
                    text: 'We cut the idea down to the first version, agree the stack and the hosting, and I send the scope and the price in writing before any work starts.',
                },
                {
                    title: 'I build in pieces and you see each one working',
                    text: 'Working software as parts are finished, not one reveal at the end, so you can change direction while it is cheap.',
                },
                {
                    title: 'Launch and handover',
                    text: 'Deployment, source code, documentation and a video walkthrough. Monthly maintenance and new features afterwards if you want them, never as a requirement.',
                },
            ],
        },
        pricing: {
            h2: 'Pricing for MVP and custom software',
            intro: 'Prices are in US dollars. The two build packages are starting prices: the scope, written after a scoping call, decides where in the range your project lands, and the price is fixed in writing before any work starts.',
            packages: [
                {
                    name: 'MVP / first version',
                    price: 900,
                    from: true,
                    currency: 'USD',
                    unit: 'once',
                    summary: 'The first working version of a web app or SaaS, scoped down to one main flow.',
                    items: ['Scoping and a written feature list', 'Web app, sign-in, payments and admin panel as needed', 'Deployment, CI, backups, source code and handover video'],
                },
                {
                    name: 'SaaS product',
                    price: 2000,
                    from: true,
                    currency: 'USD',
                    unit: 'once',
                    summary: 'A launchable multi-user SaaS: accounts, subscription billing, an admin panel and an API.',
                    items: ['Scoping and a written feature list', 'Accounts and roles, subscription payments, admin panel and API as the scope needs', 'Deployment, CI, error tracking, backups, source code and handover video'],
                },
                {
                    name: 'Ongoing development',
                    price: 500,
                    currency: 'USD',
                    unit: 'month',
                    summary: 'Ongoing fixes, updates and new features after launch.',
                    items: ['Bug fixes and dependency updates', 'Monitoring and backup checks', 'A set amount of new development per month'],
                },
            ],
            note: 'MVP and SaaS prices start at the figure shown; the written scope sets the final fixed price before any work starts. A single feature or integration for a product you already have is scoped the same way, as a fixed price or as part of ongoing development. Hosting and third-party fees, such as payment provider or AI API costs, are paid by you directly.',
        },
        proof: {
            h2: 'Software I have built and run myself',
            paragraphs: [
                'Pinlyx is a SaaS CRM built as a modular monolith on ASP.NET Core (.NET 8), EF Core and PostgreSQL, with about 790 automated tests. A search over 1.79 million companies went from 277 seconds to 15 milliseconds by importing the data into PostgreSQL with DuckDB.',
                'Combup is an AI stylist app live on the App Store and Google Play in 10 countries, built with React Native, a Python (FastAPI) backend and PostgreSQL. Klakix is an AI video studio with an open-source MCP server and Blender add-on. Hangi Hosting and Hangi Telefoncu are comparison sites generated from a database, and Handles API is a REST API for public social media data. One person built and runs all of them, which is why I scope small and ship.',
            ],
            visual: 'combup',
        },
        extra: [
            {
                h2: 'How to narrow an MVP: what goes in, what waits',
                paragraphs: [
                    'An MVP is the smallest product that lets you test whether someone will use it, and ideally pay for it. The test for every feature is whether the first user can get the core result without it.',
                ],
                list: [
                    'In the first version: one main flow that delivers the core result, sign-in, payment if you charge, and an admin panel so you can run it.',
                    'Usually not in the first version: multiple user roles beyond two, custom reporting, a native app for both platforms before the web version is proven, and notification preferences.',
                    'Always in: error tracking and backups, because a first version that loses data cannot be recovered by launching a second one.',
                ],
            },
            {
                h2: 'How much does an MVP cost, and how long does it take?',
                paragraphs: [
                    'It depends on scope, and a final number before the scope exists is a guess. The starting prices are $900 for an MVP and $2,000 for a SaaS product; the factors that move price and time the most are listed below.',
                    'An MVP starts at $900 and a SaaS product at $2,000. After a scoping call I send the fixed price and a delivery estimate in writing, and anything outside the written scope is priced separately.',
                ],
                list: [
                    'How many separate flows the product has, and how complex the main one is.',
                    'Whether you need payments, subscriptions or invoicing logic.',
                    'The number of third-party integrations and how well documented they are.',
                    'Whether you need mobile apps in addition to the web version.',
                    'How ready the design is, and whether existing data has to be migrated.',
                    'How quickly you can answer questions and review what is built.',
                ],
            },
            {
                h2: 'Which stack: C# and .NET or Node and Next.js',
                paragraphs: ['I work in both, and the choice follows the product rather than fashion. PostgreSQL is my default database for either.'],
                table: {
                    caption: 'C# with .NET compared with Node.js and Next.js for a SaaS MVP',
                    head: ['', 'C# / .NET (ASP.NET Core)', 'Node.js / Next.js (TypeScript)'],
                    rows: [
                        ['Strongest when', 'Heavy business logic, background jobs, a backend that must stay maintainable for years', 'A product that is mostly pages and forms, where search visibility matters'],
                        ['One language across the stack', 'No, backend in C# and front end in TypeScript', 'Yes, TypeScript throughout'],
                        ['Example from my work', 'Pinlyx', 'Hangi Hosting, Hangi Telefoncu, Handles API'],
                    ],
                },
            },
            {
                h2: 'Freelance full stack developer, agency or software company',
                paragraphs: ['Each option is right for a different situation. This is an honest comparison, including where a single freelancer is the weaker choice.'],
                table: {
                    caption: 'Freelance full stack developer compared with an agency and a software company',
                    head: ['', 'Freelancer (me)', 'Agency', 'Software company'],
                    rows: [
                        ['Who builds it', 'The person you talk to', 'A team, often different from the sales contact', 'A larger team with project management'],
                        ['Cost', 'Lowest overhead', 'Higher: account managers and margins', 'Highest, with formal contracts'],
                        ['Speed to start', 'Days', 'Weeks', 'Weeks to months'],
                        ['Parallel work and deadlines', 'One person, so limited', 'Better', 'Best'],
                        ['Continuity risk', 'Higher, depends on one person; source and docs are yours to reduce it', 'Lower', 'Lowest'],
                        ['Best for', 'MVPs, internal tools, a first version with a tight budget', 'Brand-led products with design and marketing together', 'Large systems with several teams and compliance needs'],
                    ],
                },
            },
        ],
        faq: {
            h2: 'MVP development questions',
            items: [
                {
                    q: 'How much does MVP development cost?',
                    a: 'An MVP starts at $900 and a SaaS product at $2,000; ongoing development is $500 a month. Where your project lands depends on how many flows the product has, whether it takes payments, how many integrations it needs and whether it includes mobile. After a scoping call I send the fixed price in writing before any work starts.',
                },
                {
                    q: 'How long does it take to build an MVP?',
                    a: 'It depends on the same factors as price, and I give a delivery estimate in writing with the scope. A narrow MVP with one main flow is far quicker than a broad one, which is why scoping comes first.',
                },
                {
                    q: 'What should an MVP include?',
                    a: 'One main flow that delivers the core result, sign-in, payment if you charge and an admin panel. Roles, advanced reports, many integrations and a native app for each platform can wait until users show they are needed.',
                },
                {
                    q: 'Should I hire a freelance developer, an agency or a software company?',
                    a: 'For an MVP or an internal tool on a tight budget, a freelance full stack developer is usually the faster and cheaper start. For several teams, tight parallel deadlines or 24/7 cover, a software company is the better fit. The comparison table above sets the trade-offs out.',
                },
                {
                    q: 'Who owns the source code?',
                    a: 'You do. At delivery you get the source code, the setup documentation, a video walkthrough and ownership of the hosting and third-party accounts, so you are never locked in to me.',
                },
                {
                    q: 'Can you build a mobile app too?',
                    a: 'Yes, with React Native (Expo), which shares logic with a web version and ships to the App Store and Google Play. Combup is built this way and is live in 10 countries.',
                },
            ],
        },
        cta: {
            h2: 'Tell me what you want to build',
            text: 'Describe the idea and who will use it, on WhatsApp or through the form. After a scoping call you get a written scope and a fixed price before any work starts.',
            whatsappText: 'Hi, I found you through eguven.dev. I would like to talk about building a web app or an MVP.',
        },
        keywords: {
            primary: ['mvp development', 'saas mvp development'],
            secondary: [
                'mvp development cost',
                'custom web application development',
                'saas development company',
                'freelance full stack developer',
                'hire full stack developer',
                'web app development',
            ],
        },
    },
    tr: {
        slug: 'web-yazilim-saas-mvp',
        name: 'Web yazılım ve SaaS MVP geliştirme',
        serviceType: 'Özel yazılım ve SaaS MVP geliştirme',
        title: 'Özel yazılım geliştirme ve SaaS MVP',
        description:
            'Web uygulaması, yönetim paneli, API ve SaaS MVP geliştirme; mobil için React Native. Tek full stack geliştirici, yazılı sabit fiyat, kaynak kod sana ait.',
        h1: 'Özel yazılım geliştirme ve SaaS MVP: web uygulaması, panel, API',
        answer:
            'Girişimciler ve küçük işletmeler için özel yazılım geliştirme ve SaaS MVP: web uygulaması, yönetim paneli, API ve React Native ile mobil; kendi SaaS ürününü işleten tek bir full stack geliştirici yapıyor. Fiyat, kapsam görüşmesinden sonra yazılı ve sabit.',
        intro: [
            'İlk sürüm iki şekilde batar: o kadar uzar ki para ya da heves biter, ya da o kadar çok özellikle çıkar ki kimse ürünün ne işe yaradığını anlamaz. MVP geliştirmenin işinin çoğu neyi dışarıda bırakacağına karar vermek, geri kalanı da para alınabilecek kadar sağlam yapmaktır.',
            "Web uygulaması, yönetim paneli, API ve bir SaaS'ın ilk sürümünü yapıyorum; mobil gerekiyorsa React Native ile. Fikri anlattığın kişi kodu yazan, yayına alan ve teslim eden kişi. Birçok ürünü böyle yaptım ve hâlâ işletiyorum: Pinlyx, Combup, Klakix ve Handles API.",
        ],
        cardLead: 'Web uygulaması, panel, API ve bir SaaS’ın ilk sürümü.',
        forWho: {
            h2: 'Web uygulaması geliştirme: kime uygun',
            fits: [
                'Bir ürün fikrin var ve gerçek kullanıcıların önüne koyabileceğin çalışan bir ilk sürüm istiyorsun.',
                'Bir işletme yürütüyorsun ve Excel’in artık taşıyamadığı bir iç araç, müşteri portalı ya da yönetim paneline ihtiyacın var.',
                'Elinde bir ürün var ve koda bakmadan değiştirmeyen birinin yazacağı bir özellik ya da entegrasyon gerekiyor.',
                'Ajans maliyeti ya da tam zamanlı işe alım olmadan, tanımlı bir iş için full stack geliştirici arıyorsun.',
                'Kiraladığın bir kara kutu değil, kaynak kodu, hesapları ve devri istiyorsun.',
            ],
            notFit: [
                'Sıkışık bir teslim tarihi için paralel çalışan birkaç geliştirici gerekiyor. Bu bir yazılım firması ya da ekip işi, tek kişinin değil.',
                '7/24 nöbetçi bir mühendislik ekibine ihtiyacın var. Aylık bakım sunuyorum, günün her saati kapsama değil.',
                'Belirsiz bir fikir için sabit fiyat istiyorsun. Ancak kapsam netleşince yazabilirim; netleştirmene de yardım ederim.',
            ],
        },
        included: {
            h2: 'Web yazılım ve özel yazılım geliştirme kapsamında neler var',
            items: [
                {
                    name: 'MVP kapsamının daraltılması',
                    text: 'Fikri, ürünü kanıtlayan tek bir ana akışa indiririz; ilk sürümde ne olduğunu ve ne olmadığını yazıya döküyoruz. Bütçe burada kazanılır ya da kaybedilir.',
                },
                {
                    name: 'Web uygulaması ve yönetim paneli',
                    text: 'Kullanıcının gördüğü uygulama ve onu işletmek için gereken panel: kullanıcıları yönet, siparişleri ya da içeriği gör, geliştiriciye sormadan sorunları çöz.',
                },
                {
                    name: 'Giriş ve ödeme',
                    text: 'Düzgün yapılmış üyelik ve giriş; ürün para alıyorsa ödeme entegrasyonu, ilk müşteri ilk gün ödeyebilsin.',
                },
                {
                    name: 'API ve entegrasyonlar',
                    text: 'Kendi ön yüzün ya da ortakların için belgelenmiş bir API ve zaten kullandığın servislerle bağlantılar.',
                },
                {
                    name: 'React Native ile mobil',
                    text: 'Ürünün uygulamaya ihtiyacı varsa React Native (Expo) web sürümüyle mantığı paylaşır ve App Store ile Google Play’e çıkar.',
                },
                {
                    name: 'Yayın, CI ve yedekleme',
                    text: 'Senin ya da benim sunucumda Docker ile yayın, her sürümden önce testleri çalıştıran bir derleme hattı ve geri yükleme denemeli yedekler.',
                },
                {
                    name: 'Teslim',
                    text: 'Kaynak kod, kurulum belgesi ve kısa bir video anlatım. Teslimde kod ve hesaplar sana ait.',
                },
            ],
        },
        process: {
            h2: 'MVP nasıl yapılır, adım adım',
            steps: [
                {
                    title: 'Fikri ve kullanıcıyı anlatırsın',
                    text: "WhatsApp'tan ya da formdan. Birkaç cümle yeter. İyi yapamayacağım bir iş ise bunu erkenden söylerim.",
                },
                {
                    title: 'Kapsam görüşmesi, sonra yazılı kapsam ve sabit fiyat',
                    text: 'Fikri ilk sürüme indirir, yığını ve yayın yerini birlikte seçeriz; iş başlamadan kapsam ve fiyatı yazılı gönderirim.',
                },
                {
                    title: 'Parça parça yaparım, her parçayı çalışırken görürsün',
                    text: 'Parçalar bittikçe çalışan yazılım; sonda tek bir açılış yok. Yön değişikliği ucuzken yapılabilir.',
                },
                {
                    title: 'Yayın ve teslim',
                    text: 'Yayına alma, kaynak kod, belgeler ve video anlatım. İstersen sonrasında aylık bakım ve yeni özellikler; hiçbir zaman zorunlu değil.',
                },
            ],
        },
        pricing: {
            h2: 'Özel yazılım ve MVP fiyatları',
            intro: 'Yazılım projeleri fiyat listesine sığmayacak kadar farklı. Her paket, kapsam görüşmesinden sonra yazılı verilen sabit bir fiyattır.',
            packages: [
                {
                    name: 'MVP / ilk sürüm',
                    price: null,
                    currency: 'TRY',
                    unit: 'once',
                    summary: 'Bir web uygulamasının ya da SaaS’ın, tek ana akışa indirilmiş ilk çalışan sürümü.',
                    items: ['Kapsam çalışması ve yazılı özellik listesi', 'Gerektiği kadar web uygulaması, giriş, ödeme ve yönetim paneli', 'Yayın, CI, yedekleme, kaynak kod ve video anlatım'],
                },
                {
                    name: 'Mevcut ürüne özellik / entegrasyon',
                    price: null,
                    currency: 'TRY',
                    unit: 'once',
                    summary: 'Elindeki ürüne eklenen tanımlı bir özellik, API ya da entegrasyon.',
                    items: ['Mevcut kodun incelenmesi', 'Özelliğin yapılması ve test edilmesi', 'Neyin değiştiğini anlatan notlarla teslim'],
                },
                {
                    name: 'Aylık bakım ve geliştirme',
                    price: null,
                    currency: 'TRY',
                    unit: 'month',
                    summary: 'Yayından sonra süren düzeltme, güncelleme ve yeni özellikler.',
                    items: ['Hata düzeltme ve bağımlılık güncellemeleri', 'İzleme ve yedek kontrolleri', 'Ayda belirli miktarda yeni geliştirme'],
                },
            ],
            note: 'Hiçbir paketin liste fiyatı yok, çünkü fiyat kapsama bağlı. İş başlamadan yazılı sabit fiyat alırsın. Sunucu ve üçüncü taraf ücretleri, örneğin ödeme sağlayıcısı ya da yapay zekâ API maliyeti, doğrudan sana aittir.',
        },
        proof: {
            h2: 'Kendim yazıp işlettiğim yazılımlar',
            paragraphs: [
                "Pinlyx, ASP.NET Core (.NET 8), EF Core ve PostgreSQL üzerinde modüler monolit olarak yazılmış bir SaaS CRM; yaklaşık 790 otomatik testi var. 1,79 milyon firmalık bir arama, veriyi DuckDB ile PostgreSQL'e aktararak 277 saniyeden 15 milisaniyeye indi.",
                "Combup, App Store ve Google Play'de 10 ülkede yayında olan yapay zekâ stil uygulaması; React Native, Python (FastAPI) arka ucu ve PostgreSQL ile yapıldı. Klakix, açık kaynak MCP sunucusu ve Blender eklentisi olan bir yapay zekâ video stüdyosu. Hangi Hosting ve Hangi Telefoncu veritabanından üretilen karşılaştırma siteleri, Handles API de herkese açık sosyal medya verisi için bir REST API. Hepsini tek kişi kurdu ve işletiyor; küçük kapsamla başlayıp yayına almamın sebebi bu.",
            ],
            visual: 'combup',
        },
        extra: [
            {
                h2: 'MVP kapsamı nasıl daraltılır: ne girer, ne bekler',
                paragraphs: [
                    'MVP, birinin kullanıp kullanmayacağını, mümkünse para ödeyip ödemeyeceğini sınamana yarayan en küçük üründür. Her özelliğin sınavı şu: ilk kullanıcı onsuz çekirdek sonuca ulaşabiliyor mu?',
                ],
                list: [
                    'İlk sürümde: çekirdek sonucu veren tek ana akış, giriş, para alıyorsan ödeme ve işletmek için bir yönetim paneli.',
                    'Genelde ilk sürümde değil: ikiden fazla kullanıcı rolü, özel raporlama, web sürümü kanıtlanmadan iki platform için yerel uygulama ve bildirim tercihleri.',
                    'Henüz değil: çok sayıda üçüncü taraf entegrasyonu, beyaz etiket temalar, çoklu dil desteği ve otomatik karşılama e-postaları. Gerçek kullanıcılar isteyince eklenir.',
                    'Her zaman içinde: hata izleme ve yedekleme; çünkü veri kaybeden bir ilk sürümü ikinci bir sürüm çıkararak geri getiremezsin.',
                ],
            },
            {
                h2: 'MVP ne kadar tutar, ne kadar sürer',
                paragraphs: [
                    'Kapsama bağlı; kapsam yokken verilen rakam tahmindir. Fiyatı ve süreyi en çok etkileyen etkenler aşağıda. Yazılım fiyatları bu yüzden herkes için aynı bir liste olamıyor.',
                    'MVP işleri için fiyat yayımlamıyorum. Kapsam görüşmesinden sonra sabit fiyatı ve tahmini teslim süresini yazılı gönderirim; yazılı kapsamın dışındaki her şey ayrıca fiyatlanır.',
                ],
                list: [
                    'Ürünün kaç ayrı akışı olduğu ve ana akışın ne kadar karmaşık olduğu.',
                    'Ödeme, abonelik ya da fatura mantığı gerekip gerekmediği.',
                    'Üçüncü taraf entegrasyon sayısı ve bunların ne kadar iyi belgelenmiş olduğu.',
                    'Web sürümüne ek olarak mobil uygulama gerekip gerekmediği.',
                    'Tasarımın ne kadar hazır olduğu ve mevcut verinin taşınması gerekip gerekmediği.',
                    'Sorulara ne kadar hızlı dönüş yaptığın ve yapılanı ne kadar çabuk incelediğin.',
                ],
            },
            {
                h2: 'Yığın seçimi: C# ve .NET mi, Node ve Next.js mi',
                paragraphs: ['İkisiyle de çalışıyorum; seçim moda değil ürüne göre yapılır. İkisinde de varsayılan veritabanım PostgreSQL.'],
                table: {
                    caption: 'SaaS MVP için C# ile .NET ve Node.js ile Next.js karşılaştırması',
                    head: ['', 'C# / .NET (ASP.NET Core)', 'Node.js / Next.js (TypeScript)'],
                    rows: [
                        ['En güçlü olduğu yer', 'Ağır iş mantığı, arka plan işleri, yıllarca bakımı kolay kalması gereken arka uç', 'Çoğunlukla sayfa ve formdan oluşan, arama görünürlüğünün önemli olduğu ürün'],
                        ['Tüm yığında tek dil', 'Hayır, arka uç C#, ön yüz TypeScript', 'Evet, baştan sona TypeScript'],
                        ['Sonradan geliştirici bulma', 'Geniş .NET geliştirici havuzu', 'Geniş TypeScript geliştirici havuzu'],
                        ['İşlerimden örnek', 'Pinlyx', 'Hangi Hosting, Hangi Telefoncu, Handles API'],
                    ],
                },
            },
            {
                h2: 'Freelance yazılımcı mı, ajans mı, yazılım firması mı',
                paragraphs: ['Her seçenek farklı bir durum için doğru. Bu, tek bir freelance geliştiricinin zayıf kaldığı yerler dahil dürüst bir karşılaştırma.'],
                table: {
                    caption: 'Freelance yazılımcı, ajans ve yazılım firması karşılaştırması',
                    head: ['', 'Freelance (ben)', 'Ajans', 'Yazılım firması'],
                    rows: [
                        ['İşi kim yapar', 'Konuştuğun kişi', 'Bir ekip, çoğu zaman satış görüşmesindeki kişiden farklı', 'Proje yönetimli, daha büyük bir ekip'],
                        ['Maliyet', 'En düşük genel gider', 'Daha yüksek: hesap yöneticileri ve kâr payı', 'En yüksek, resmî sözleşmelerle'],
                        ['Başlama hızı', 'Günler', 'Haftalar', 'Haftalar, aylar'],
                        ['Paralel iş ve teslim tarihi', 'Tek kişi, yani sınırlı', 'Daha iyi', 'En iyi'],
                        ['Süreklilik riski', 'Daha yüksek, tek kişiye bağlı; kaynak kod ve belge sende olduğu için azalır', 'Daha düşük', 'En düşük'],
                        ['En uygun olduğu iş', 'MVP, iç araç, dar bütçeli ilk sürüm', 'Tasarım ve pazarlamanın birlikte yürüdüğü markalı ürünler', 'Birden fazla ekibin ve uyum şartlarının olduğu büyük sistemler'],
                    ],
                },
            },
        ],
        faq: {
            h2: 'Özel yazılım ve MVP hakkında sorular',
            items: [
                {
                    q: 'Özel yazılım geliştirme ne kadar tutar?',
                    a: 'Ürünün kaç akışı olduğuna, ödeme alıp almadığına, kaç entegrasyon gerektiğine ve mobil içerip içermediğine bağlı. Kapsam görüşmesinden sonra yazılı sabit fiyat veririm; kapsam netleşmeden rakam söylemem.',
                },
                {
                    q: 'Yazılım fiyatları neye göre belirlenir?',
                    a: 'Akış sayısı, ödeme ve abonelik mantığı, entegrasyonlar, mobil ihtiyacı, tasarımın hazır olup olmadığı ve veri taşıma gerekliliği fiyatı belirler. Bu yüzden aynı görünen iki proje çok farklı fiyatlanabilir.',
                },
                {
                    q: 'MVP geliştirme ne kadar sürer?',
                    a: 'Fiyatı belirleyen etkenlere bağlı; tahmini teslim süresini kapsamla birlikte yazılı veririm. Tek ana akışlı dar bir MVP, geniş birinden çok daha hızlı biter; kapsam çalışması bu yüzden başta yapılır.',
                },
                {
                    q: 'Bir MVP’de neler olmalı?',
                    a: 'Çekirdek sonucu veren tek ana akış, giriş, para alıyorsan ödeme ve bir yönetim paneli. Roller, gelişmiş raporlar, çok sayıda entegrasyon ve her platform için yerel uygulama, kullanıcılar ihtiyaç olduğunu gösterene kadar bekleyebilir.',
                },
                {
                    q: 'Freelance yazılımcı mı, yazılım firması mı tercih etmeliyim?',
                    a: 'Dar bütçeli bir MVP ya da iç araç için freelance bir full stack geliştirici genelde daha hızlı ve ucuz bir başlangıç. Birkaç ekip, sıkı paralel teslim tarihleri ya da 7/24 kapsama gerekiyorsa yazılım firması daha uygun. Yukarıdaki tablo tercihleri açıkça gösteriyor.',
                },
                {
                    q: 'Kaynak kod kime ait?',
                    a: 'Sana. Teslimde kaynak kodu, kurulum belgesini, video anlatımı ve sunucu ile üçüncü taraf hesaplarının sahipliğini alırsın; bana bağımlı kalmazsın.',
                },
                {
                    q: 'Mobil uygulama yaptırmak istiyorum, yapabilir misin?',
                    a: 'Evet, web sürümüyle mantığı paylaşan ve App Store ile Google Play’e çıkan React Native (Expo) ile. Combup bu şekilde yapıldı ve 10 ülkede yayında.',
                },
                {
                    q: 'Yayından sonra bakım yapıyor musun?',
                    a: 'Evet, düzeltme, güncelleme, izleme ve yeni özellikler için isteğe bağlı bir aylık paketle. Zorunlu değil, kodu istediğin zaman başka bir geliştiriciye götürebilirsin.',
                },
            ],
        },
        cta: {
            h2: 'Ne yapmak istediğini anlat',
            text: "Fikri ve kimin kullanacağını WhatsApp'tan ya da formdan anlat. Kapsam görüşmesinden sonra, iş başlamadan yazılı kapsam ve sabit fiyat alırsın.",
            whatsappText: 'Merhaba, eguven.dev üzerinden ulaşıyorum. Bir web uygulaması ya da MVP yaptırmak hakkında konuşmak istiyorum.',
        },
        keywords: {
            primary: ['özel yazılım geliştirme', 'web yazılım'],
            secondary: [
                'yazılım firması',
                'özel yazılım',
                'freelance yazılımcı',
                'yazılım fiyatları',
                'web uygulaması geliştirme',
                'mvp geliştirme',
                'mobil uygulama yaptırma',
            ],
        },
    },
} satisfies Service;
