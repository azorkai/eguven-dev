import type { Service } from '../types';

export default {
    id: 'seo',
    related: ['google-ads', 'web', 'social'],
    en: {
        slug: 'seo-consultant',
        name: 'SEO consulting and technical SEO audit',
        serviceType: 'SEO consulting',
        title: 'Freelance SEO Consultant and Technical SEO Audit',
        description:
            'Freelance SEO consultant in Istanbul. Technical SEO audit from $100, monthly SEO from $300: fixes, Google indexing and researched articles. No ranking promises.',
        h1: 'Freelance SEO consultant: technical SEO audit, indexing and content',
        answer:
            'I am a freelance SEO consultant. I run technical SEO audits from $100 and monthly SEO from $300 for small businesses: fixes, Google indexing and researched articles. My own sites went from 932 to 12,434 monthly Google clicks in three months.',
        intro: [
            'I do the work myself: the audit, the fixes, the keyword research and the articles. Güven Yazılım is a one-person company in Istanbul, not an agency, so the person you talk to is the person who opens Search Console and edits your templates.',
            'The method is the one I use on my own sites. It starts from measured search volume and from what Google reports about your pages, not from guesses. I do not promise rankings. I show you the numbers every month.',
        ],
        cardLead: 'Technical audits, Google indexing fixes and researched articles, measured in Search Console.',
        forWho: {
            h2: 'Who this SEO consulting fits',
            fits: [
                'Small businesses and founders whose site exists but gets little traffic from Google.',
                'Sites with pages stuck at "Crawled - currently not indexed" or "Discovered - currently not indexed".',
                'Teams that want the technical fixes made, not just a PDF of recommendations to hand to a developer.',
                'Owners of database-driven sites with many similar pages, where duplicates and thin pages are the main risk.',
                'Anyone who prefers a monthly routine of fixes and articles over a one-off report.',
            ],
            notFit: [
                'Anyone who wants a guaranteed ranking or a first-page promise by a date.',
                'Buying links in bulk or using private blog networks. I do not do that.',
                'Sites that nobody on the project can edit, because most fixes need access to the site itself.',
                'Large sites that need a dedicated in-house SEO team rather than one consultant.',
            ],
        },
        included: {
            h2: 'What is included in monthly SEO management',
            items: [
                {
                    name: 'Technical SEO audit',
                    text: 'Your crawl, Search Console and index data reviewed together, ending in a prioritized fix list ordered by impact and effort.',
                },
                {
                    name: 'Fixes',
                    text: 'I make the in-scope changes myself: canonicals, redirects, sitemap, internal links, structured data and meta data. Where a developer is needed, I write exact instructions.',
                },
                {
                    name: 'Indexing',
                    text: 'I check which pages Google has indexed, diagnose the excluded ones and submit the important URLs through Search Console and IndexNow.',
                },
                {
                    name: 'Keyword research',
                    text: 'Topics are chosen from measured monthly search volume and from who already ranks, so each article targets something people actually type.',
                },
                {
                    name: 'Researched articles',
                    text: 'Articles of about 1,000 words with title, meta description and internal links, written for the reader first. Four a month in Monthly, eight in Monthly Plus.',
                },
                {
                    name: 'Outreach (Monthly Plus)',
                    text: 'I contact relevant sites about links, only where the link makes sense for their readers.',
                },
                {
                    name: 'Monthly report',
                    text: 'Clicks, impressions and indexed pages from Search Console, what changed and what comes next, in plain numbers.',
                },
            ],
        },
        process: {
            h2: 'How a technical SEO audit and monthly SEO run',
            steps: [
                {
                    title: 'You send the site and the goal',
                    text: 'The address, what you sell and what you want from Google. I ask for read-only Search Console access, which is where most of the evidence is.',
                },
                {
                    title: 'I audit and send the fix list',
                    text: 'The audit takes about four days. You get a written list of problems in priority order, with the reason for each one.',
                },
                {
                    title: 'Fixes and content, month by month',
                    text: 'On a monthly package I work through the list, publish researched articles and push the important pages for indexing.',
                },
                {
                    title: 'You see the numbers',
                    text: 'Each month a short report with what Search Console shows. If something is not working, I say so and change the plan.',
                },
            ],
        },
        pricing: {
            h2: 'SEO consultant pricing',
            intro: 'Prices are in US dollars. Indexing problems are diagnosed inside the audit and are not billed separately.',
            packages: [
                {
                    name: 'Technical SEO audit',
                    price: 100,
                    currency: 'USD',
                    unit: 'once',
                    delivery: '4 days',
                    summary: 'A one-time audit of your site with a prioritized list of fixes.',
                    items: [
                        'Technical SEO audit based on your Search Console data',
                        'Diagnosis of pages that are not indexed and why',
                        'Prioritized fix list, ordered by impact and effort',
                        'Written walkthrough of what to do first',
                    ],
                },
                {
                    name: 'Monthly SEO',
                    price: 300,
                    currency: 'USD',
                    unit: 'month',
                    summary: 'Audit, fixes, indexing and four researched articles every month.',
                    items: [
                        'Technical SEO audit and the fixes in scope',
                        '4 researched articles a month',
                        'Indexing work through Search Console and IndexNow',
                        'Monthly report from Search Console',
                    ],
                },
                {
                    name: 'Monthly SEO Plus',
                    price: 650,
                    currency: 'USD',
                    unit: 'month',
                    summary: 'Everything in Monthly SEO, with more content, internal linking and outreach.',
                    items: [
                        'Everything in Monthly SEO',
                        '8 researched articles a month',
                        'Internal linking across the site',
                        'Outreach to relevant sites',
                    ],
                },
            ],
            note: 'Each price covers a defined scope that is confirmed in writing before any work starts. No ranking or traffic is guaranteed. Large sites or unusual fixes can change the scope, and I tell you before it changes the price.',
        },
        proof: {
            h2: 'Proof: my own sites, not client work',
            paragraphs: [
                'Between August and November 2026 the monthly Google clicks of my own portfolio of sites went from 932 to 3,431, then 9,543, then 12,434 (Google Search Console). These are my own sites, not client results.',
                'I did the technical SEO, the keyword research from real search volume, the content and the indexing myself. The tooling is my own SEO measurement and keyword engine, plus Search Console, Bing Webmaster, IndexNow, JSON-LD and sitemaps. Hangi Hosting and Hangi Telefoncu are two of the programmatic SEO sites I built and run, comparison pages generated from a database.',
                'These sites started small, so the percentages say little about what yours would do. What carries over is the method and the habit of measuring.',
            ],
            visual: 'seo-clicks',
        },
        extra: [
            {
                h2: 'What the Google Search Console index statuses mean and how to fix them',
                paragraphs: [
                    'The Pages report in Search Console lists why a URL is not in Google’s index. Some statuses are normal, others point to a real problem. These are the ones I see most, with the usual cause and fix.',
                ],
                table: {
                    caption: 'Common index statuses in Search Console',
                    head: ['Status', 'What it means', 'Usual cause', 'What to do'],
                    rows: [
                        [
                            'Crawled - currently not indexed',
                            'Google fetched the page and decided not to add it, for now.',
                            'Thin or near-duplicate content, weak internal links, or low overall quality of the site.',
                            'Make the page clearly different and useful, link to it from stronger pages, merge near-duplicates, then request indexing once.',
                        ],
                        [
                            'Discovered - currently not indexed',
                            'Google knows the URL but has not crawled it yet.',
                            'Few internal links, a large batch of new URLs, or a slow server.',
                            'Link to the page from important pages, keep low-value URLs out of the sitemap and improve server response time.',
                        ],
                        [
                            'Duplicate without user-selected canonical',
                            'Google found duplicate pages and no canonical tag, so it chose one itself.',
                            'URL parameters, http and https or www variants, near-identical pages.',
                            'Add a self-referencing canonical to each page, redirect the variants and make similar pages different.',
                        ],
                        [
                            'Alternate page with proper canonical tag',
                            'The page points to another URL as its canonical and Google follows it.',
                            'Intended canonicals for parameters or variants. Usually not a problem.',
                            'Check the canonical target is the right page. If this page should rank, fix its canonical.',
                        ],
                        [
                            'Excluded by noindex',
                            'The page tells Google not to index it.',
                            'A noindex meta tag or X-Robots-Tag header left over from staging or set by a plugin.',
                            'Remove the noindex if the page should be indexed, check the HTTP header as well, then validate the fix in Search Console.',
                        ],
                    ],
                },
            },
        {
            h2: 'What a technical SEO audit checks',
            paragraphs: [
                'A technical SEO audit answers one question: can Google find, read and index the pages that matter, and are they the right ones? This is the checklist I work through.',
            ],
            list: [
                'Indexability: which URLs are indexed, which are excluded and whether that matches what you want.',
                'Canonical and hreflang tags: one clear canonical per page, and correct language alternates on multilingual sites.',
                'Sitemap: only indexable, canonical URLs, kept up to date and submitted in Search Console.',
                'Internal links: important pages are reachable in a few clicks and no page is left without a link pointing to it.',
                'Speed and Core Web Vitals: real-user data for LCP, INP and CLS, and what slows the main templates.',
                'JavaScript rendering: pages drawn in the browser can look empty in the raw HTML that a crawler fetches first.',
                'Structured data: valid JSON-LD that matches what is visible on the page.',
                'robots.txt: nothing important is blocked, and the rules for AI crawlers are a deliberate choice.',
            ],
        },
        {
            h2: 'What changed for Google AI Overviews, ChatGPT and Perplexity',
            paragraphs: [
                'Most of what makes a page rank in Google also makes it usable by AI search. There is no secret markup that guarantees a citation, and nobody can promise one. A few practical things do matter.',
                'Put a short, direct answer near the top of the page. AI answers tend to quote a self-contained sentence or two, so the opening of the page should say what the thing is, who it is for and the key fact. Keep the page readable without JavaScript: the content should be in the HTML the server sends, because many AI crawlers do not run scripts. And check robots.txt, because blocking Googlebot or an AI crawler by mistake, often at the CDN or firewall level, removes you from that source.',
                'Beyond that it is the old work: pages that answer a real question better than the alternatives, from a site that is clearly about something. I build this into the audit instead of selling it as a separate service.',
            ],
        },
        {
            h2: 'What SEO costs and what the price depends on',
            paragraphs: [
                'There is no honest single price for SEO, because the work depends on the site. A few things move the price more than anything else.',
            ],
            list: [
                'The size and condition of the site: a 20-page site with a clean setup is a different job from a store with thousands of URLs and duplicates.',
                'How competitive your keywords are: a query that large brands target needs far more than one with little competition.',
                'How much content is needed: the number of articles per month is the biggest variable cost.',
                'Whether the fixes need development: canonical, redirect and template changes cost time, and I do that part myself.',
                'Who does it: a freelance consultant has no account managers in the price, while agencies add that layer.',
                'Whether you pay a fixed price for a written scope or by the hour: I use fixed prices so you know the total first.',
            ],
        },
        ],
        faq: {
            h2: 'SEO consultant FAQ',
            items: [
                {
                    q: 'How much does SEO cost?',
                    a: 'My packages are $100 for a one-time technical SEO audit, $300 a month for monthly SEO and $650 a month for Monthly SEO Plus. The price depends on the size of the site, the competition and the number of articles. The exact scope and total are written down before work starts.',
                },
                {
                    q: 'What is the difference between a technical SEO audit and monthly SEO?',
                    a: 'The audit is a one-time diagnosis with a prioritized fix list. Monthly SEO includes the audit, makes the fixes, handles indexing and adds four researched articles each month. Choose the audit if you or your developer will do the fixes, and monthly SEO if you want it done.',
                },
                {
                    q: 'How long does SEO take to show results?',
                    a: 'Usually weeks for indexing to improve and several months for traffic to follow. My own sites went from 932 to 12,434 monthly Google clicks in three months, but that depends on the site and the competition, and I cannot promise it for yours.',
                },
                {
                    q: 'Why is my page "Crawled - currently not indexed"?',
                    a: 'Google fetched the page and decided it was not worth adding yet. The usual causes are thin or near-duplicate content, weak internal links or low overall site quality. Fix the page and the links to it, then request indexing once instead of repeatedly.',
                },
                {
                    q: 'Do you guarantee rankings?',
                    a: 'No, and be careful with anyone who does. Rankings depend on competition, your site and Google’s decisions. What I commit to is the scope in writing and a monthly report in plain numbers.',
                },
                {
                    q: 'Can I do SEO myself instead of hiring a consultant?',
                    a: 'Yes, the basics are learnable: write useful pages, fix indexing problems and link your pages together. A consultant saves time on diagnosis and on technical fixes. The audit is the cheapest way to find out what to do first.',
                },
                {
                    q: 'What access do you need?',
                    a: 'Read-only access to Search Console is the main thing, plus a way to change the site or a developer who will. I do not need your passwords and I do not take over your accounts.',
                },
                {
                    q: 'Do you write the content as well?',
                    a: 'Yes. Monthly packages include researched articles of about 1,000 words with title, meta description and internal links, based on measured search volume. They are written for readers first, not stuffed with keywords.',
                },
            ],
        },
        cta: {
            h2: 'Tell me about your site',
            text: 'Send the address of your site and what you want from Google. I reply with the package that fits, or with an honest no.',
            whatsappText: 'Hi, I found you through eguven.dev. I would like to talk about SEO for my site: (site address).',
        },
        keywords: {
            primary: ['freelance seo consultant', 'technical seo audit'],
            secondary: [
                'seo audit service',
                'seo pricing',
                'how much does seo cost',
                'monthly seo services',
                'crawled currently not indexed',
                'discovered currently not indexed',
                'google indexing issues',
                'seo content writing',
                'seo services for small business',
            ],
        },
    },
    tr: {
        slug: 'seo-danismanligi',
        name: 'SEO danışmanlığı ve teknik SEO',
        serviceType: 'SEO danışmanlığı',
        title: 'SEO Danışmanlığı: Teknik SEO Denetimi ve Aylık SEO',
        description:
            'İstanbul’da SEO danışmanlığı: teknik SEO denetimi 2.000 TL, aylık SEO 6.000 TL, Google dizin sorunları ve SEO uyumlu makale. Sıralama garantisi yok.',
        h1: 'SEO danışmanlığı: teknik SEO, Google dizin sorunları ve SEO içeriği',
        answer:
            'İstanbul’dan SEO danışmanlığı veriyorum: teknik SEO denetimi 2.000 TL, aylık SEO 6.000 TL’den başlıyor; dizin sorunları ve SEO uyumlu makale ayrıca alınabiliyor. Kendi sitelerimin aylık Google tıklaması üç ayda 932’den 12.434’e çıktı.',
        intro: [
            'Google’da “seo danışmanlığı” diye aradığında ajanlar, hizmet platformları ve bireysel danışmanlar çıkar. Güven Yazılım bir ajans değil, İstanbul’da tek kişilik bir şirket: denetimi, düzeltmeleri, anahtar kelime araştırmasını ve makaleleri ben yapıyorum. Konuştuğun kişi Search Console’u açan ve şablonlarına dokunan kişi.',
            'Yöntem kendi sitelerimde kullandığım yöntem. Tahminle değil, ölçülmüş arama hacmiyle ve Google’ın sayfaların hakkında gerçekte ne söylediğiyle başlıyorum. Sıralama sözü vermem; rakamları her ay gösteririm.',
        ],
        cardLead: 'Teknik SEO denetimi, Google dizin sorunları ve SEO uyumlu makale; hepsi Search Console ile ölçülür.',
        forWho: {
            h2: 'Bu SEO hizmeti kime uygun',
            fits: [
                'Sitesi olan ama Google’dan az trafik alan küçük işletmeler ve kurucular.',
                'Sayfaları Search Console’da “Tarandı - şu anda dizine eklenmedi” ya da “Keşfedildi - şu anda dizine eklenmedi” durumunda kalanlar.',
                'Önerilerin yazıldığı bir PDF değil, düzeltmelerin yapılmasını isteyenler.',
                'Çok sayıda benzer sayfası olan, veritabanından üretilen sitelerin sahipleri; asıl risk orada tekrarlanan ve zayıf sayfalar.',
                'Tek seferlik rapor yerine her ay düzeltme ve makale rutini isteyenler.',
            ],
            notFit: [
                'Belirli bir tarihte ilk sayfa ya da sıralama garantisi isteyenler.',
                'Toplu link satın almak ya da özel blog ağları kullanmak isteyenler. Bunu yapmıyorum.',
                'Projede kimsenin sitede değişiklik yapamadığı durumlar; düzeltmelerin çoğu siteye erişim ister.',
                'Tek danışman yerine ayrı bir ekip gerektiren çok büyük siteler.',
            ],
        },
        included: {
            h2: 'Aylık SEO yönetiminde neler var',
            items: [
                {
                    name: 'Teknik SEO denetimi',
                    text: 'Tarama, Search Console ve dizin verisi birlikte incelenir; sonuç etki ve emeğe göre sıralanmış bir düzeltme listesidir.',
                },
                {
                    name: 'Düzeltmeler',
                    text: 'Kapsamdaki değişiklikleri kendim yaparım: canonical, yönlendirme, site haritası, iç linkler, yapılandırılmış veri ve meta bilgiler. Geliştirici gerekiyorsa net talimat yazarım.',
                },
                {
                    name: 'Dizine alma',
                    text: 'Hangi sayfaların Google dizininde olduğuna bakarım, dışarıda kalanların nedenini teşhis ederim, önemli adresleri Search Console ve IndexNow ile gönderirim.',
                },
                {
                    name: 'Anahtar kelime araştırması',
                    text: 'Konular ölçülmüş aylık arama hacmine ve şu an kimin sıralandığına bakılarak seçilir; her makale insanların gerçekten yazdığı bir aramayı hedefler.',
                },
                {
                    name: 'SEO uyumlu makale',
                    text: 'Yaklaşık 1.000 kelimelik, başlığı, meta açıklaması ve iç linkleri hazır makaleler; önce okur için yazılır. Aylık SEO’da dört, Plus’ta sekiz.',
                },
                {
                    name: 'Tanıtım (Aylık SEO Plus)',
                    text: 'İlgili sitelere link için ulaşırım; yalnızca o sitenin okuruna da anlamlı gelen linkler için.',
                },
                {
                    name: 'Aylık rapor',
                    text: 'Search Console’dan tıklama, gösterim ve dizindeki sayfa sayısı; ne değişti, sırada ne var, sade rakamlarla.',
                },
            ],
        },
        process: {
            h2: 'Teknik SEO denetimi ve aylık SEO nasıl işliyor',
            steps: [
                {
                    title: 'Sen siteyi ve hedefi anlatırsın',
                    text: 'Site adresi, ne sattığın ve Google’dan ne beklediğin. Kanıtın çoğu Search Console’da olduğu için salt okunur erişim isterim.',
                },
                {
                    title: 'Ben denetler, düzeltme listesini gönderirim',
                    text: 'Denetim yaklaşık dört gün sürer. Sorunların öncelik sırasıyla yazılı listesini ve her birinin nedenini alırsın.',
                },
                {
                    title: 'Düzeltme ve içerik, ay ay',
                    text: 'Aylık pakette listeyi sırayla yaparım, araştırılmış makaleleri yayına alırım, önemli sayfaların dizine girmesi için uğraşırım.',
                },
                {
                    title: 'Rakamları görürsün',
                    text: 'Her ay Search Console’un gösterdiği şeyi anlatan kısa bir rapor. Bir şey işe yaramıyorsa söylerim ve planı değiştiririm.',
                },
            ],
        },
        pricing: {
            h2: 'SEO fiyatları',
            intro: 'Üç ayrı grup var, istediğini tek başına alabilirsin: SEO yönetimi, dizin ve Search Console işleri, SEO uyumlu makale. Fiyatlar Türk lirası.',
            packages: [
                {
                    name: 'Teknik SEO denetimi',
                    price: 2000,
                    currency: 'TRY',
                    unit: 'once',
                    delivery: '4 gün',
                    summary: 'SEO grubu: sitenin tek seferlik denetimi ve öncelikli düzeltme listesi.',
                    items: [
                        'Search Console verisine dayalı teknik SEO denetimi',
                        'Dizine girmeyen sayfaların ve nedenlerinin teşhisi',
                        'Etki ve emeğe göre sıralı düzeltme listesi',
                        'Önce neyin yapılacağını anlatan yazılı özet',
                    ],
                },
                {
                    name: 'Aylık SEO',
                    price: 6000,
                    currency: 'TRY',
                    unit: 'month',
                    summary: 'SEO grubu: denetim, düzeltmeler ve her ay dört araştırılmış makale.',
                    items: [
                        'Teknik SEO denetimi ve kapsamdaki düzeltmeler',
                        'Ayda 4 araştırılmış makale',
                        'Search Console ve IndexNow ile dizine alma işleri',
                        'Search Console’dan aylık rapor',
                    ],
                },
                {
                    name: 'Aylık SEO Plus',
                    price: 12000,
                    currency: 'TRY',
                    unit: 'month',
                    summary: 'SEO grubu: Aylık SEO’nun tamamı, üstüne daha çok içerik, iç linkleme ve tanıtım.',
                    items: [
                        'Aylık SEO’daki her şey',
                        'Ayda 8 araştırılmış makale',
                        'Site genelinde iç linkleme',
                        'İlgili sitelere tanıtım',
                    ],
                },
                {
                    name: 'Dizin teşhisi',
                    price: 1000,
                    currency: 'TRY',
                    unit: 'once',
                    summary: 'Dizin grubu: Search Console’daki dizin durumlarının teşhisi, düzeltme yapılmaz.',
                    items: [
                        'Search Console sayfa raporundaki durumların tek tek sınıflandırılması',
                        'Her durum için neden ve önerilen çözüm',
                        'Önem sırasına göre yazılı liste',
                    ],
                },
                {
                    name: 'Dizin teşhisi + düzeltme',
                    price: 3000,
                    currency: 'TRY',
                    unit: 'once',
                    summary: 'Dizin grubu: teşhis ve ardından düzeltmelerin yapılması.',
                    items: [
                        'Dizin teşhisindeki her şey',
                        'Canonical, yönlendirme, site haritası, noindex ve iç link düzeltmeleri',
                        'Önemli sayfalar için dizine ekleme isteği',
                    ],
                },
                {
                    name: 'Dizin 30 gün takip',
                    price: 5500,
                    currency: 'TRY',
                    unit: 'month',
                    delivery: '30 gün',
                    summary: 'Dizin grubu: teşhis, düzeltme ve ardından 30 gün boyunca izleme.',
                    items: [
                        'Dizin teşhisi ve düzeltme',
                        '30 gün boyunca dizin durumlarının izlenmesi',
                        'Yeni çıkan sorunlara müdahale',
                        'Sonda kısa bir sonuç raporu',
                    ],
                },
                {
                    name: 'SEO makale: 1 adet',
                    price: 250,
                    currency: 'TRY',
                    unit: 'once',
                    summary: 'Makale grubu: 1.000 kelimelik tek makale.',
                    items: [
                        '1.000 kelimelik SEO uyumlu makale',
                        'Anahtar kelime araştırması',
                        'Başlık, meta açıklama ve iç linkler',
                    ],
                },
                {
                    name: 'SEO makale: aylık 4',
                    price: 900,
                    currency: 'TRY',
                    unit: 'month',
                    summary: 'Makale grubu: her ay dört makale.',
                    items: [
                        'Ayda 4 adet 1.000 kelimelik makale',
                        'Her biri için anahtar kelime araştırması',
                        'Başlık, meta açıklama ve iç linkler',
                    ],
                },
                {
                    name: 'SEO makale: aylık 8',
                    price: 1600,
                    currency: 'TRY',
                    unit: 'month',
                    summary: 'Makale grubu: her ay sekiz makale.',
                    items: [
                        'Ayda 8 adet 1.000 kelimelik makale',
                        'Her biri için anahtar kelime araştırması',
                        'Başlık, meta açıklama ve iç linkler',
                    ],
                },
            ],
            note: 'Her fiyat, iş başlamadan önce yazılı olarak netleşen bir kapsamı karşılar. Sıralama ya da trafik garantisi verilmez. Çok büyük siteler ya da alışılmadık düzeltmeler kapsamı değiştirebilir; fiyat değişecekse işe başlamadan önce söylerim.',
        },
        proof: {
            h2: 'Kanıt: müşteri işi değil, kendi sitelerim',
            paragraphs: [
                'Ağustos ile Kasım 2026 arasında kendi site portföyümün aylık Google tıklaması önce 932, sonra 3.431, 9.543 ve 12.434 oldu (Google Search Console). Bunlar kendi sitelerim, müşteri sonucu değil.',
                'Teknik SEO’yu, gerçek arama hacmine dayalı anahtar kelime araştırmasını, içeriği ve dizine aldırmayı kendim yaptım. Araçlar kendi SEO ölçüm ve anahtar kelime motorum; ayrıca Search Console, Bing Webmaster, IndexNow, JSON-LD ve site haritaları. Hangi Hosting ile Hangi Telefoncu, kurup işlettiğim programatik SEO sitelerinden ikisi: veritabanından üretilen karşılaştırma sayfaları.',
                'Bu siteler küçükten başladı; yüzdeler senin sitenin ne yapacağı hakkında az şey söyler. Taşınabilen şey yöntem ve ölçme alışkanlığı.',
            ],
            visual: 'seo-clicks',
        },
        extra: [
            {
                h2: 'Search Console’daki dizin durumları ne demek, nasıl çözülür',
                paragraphs: [
                    'Search Console’daki Sayfalar raporu, bir adresin neden Google dizininde olmadığını listeler. Bazı durumlar normaldir, bazıları gerçek bir soruna işaret eder. En sık gördüklerim, genelde nedenleri ve çözümleriyle aşağıda. Raporun Türkçe arayüzünde ifadeler biraz farklı çıkabilir.',
                ],
                table: {
                    caption: 'Search Console’da sık görülen dizin durumları',
                    head: ['Durum', 'Ne demek', 'Genelde neden', 'Ne yapılır'],
                    rows: [
                        [
                            'Tarandı - şu anda dizine eklenmedi (Crawled - currently not indexed)',
                            'Google sayfayı çekti ama şimdilik dizine eklemeye karar vermedi.',
                            'İnce ya da başka sayfalara çok benzeyen içerik, zayıf iç link, sitenin genel kalitesi.',
                            'Sayfayı belirgin biçimde farklı ve yararlı yap, daha güçlü sayfalardan link ver, benzerleri birleştir, sonra dizine ekleme isteğini bir kez gönder.',
                        ],
                        [
                            'Keşfedildi - şu anda dizine eklenmedi (Discovered - currently not indexed)',
                            'Google adresi biliyor ama henüz taramadı.',
                            'Az iç link, bir anda eklenen çok sayıda yeni adres ya da yavaş sunucu.',
                            'Önemli sayfalardan bu sayfaya link ver, değersiz adresleri site haritasından çıkar, sunucu yanıt süresini iyileştir.',
                        ],
                        [
                            'Duplicate without user-selected canonical (kullanıcı tarafından seçilmiş standart sayfa olmayan kopya)',
                            'Google kopya sayfalar buldu, canonical etiketi yok; birini kendisi seçti.',
                            'URL parametreleri, http/https ve www varyantları, birbirine çok benzeyen sayfalar.',
                            'Her sayfaya kendine işaret eden canonical ekle, varyantları yönlendir, benzer sayfaları birbirinden ayır.',
                        ],
                        [
                            'Alternate page with proper canonical tag (uygun canonical etiketli alternatif sayfa)',
                            'Sayfa başka bir adresi canonical olarak gösteriyor, Google de buna uyuyor.',
                            'Parametre ya da varyant için bilerek verilmiş canonical. Genelde sorun değil.',
                            'Canonical’ın gösterdiği sayfanın doğru olduğunu kontrol et. Bu sayfa sıralanmalıysa canonical’ı düzelt.',
                        ],
                        [
                            'Excluded by noindex (noindex etiketiyle hariç tutuldu)',
                            'Sayfa Google’a kendini dizine eklememesini söylüyor.',
                            'Test ortamından kalan ya da bir eklentinin koyduğu noindex meta etiketi veya X-Robots-Tag başlığı.',
                            'Sayfa dizine girmeliyse noindex’i kaldır, HTTP başlığına da bak, sonra Search Console’da düzeltmeyi doğrula.',
                        ],
                    ],
                },
            },
        {
            h2: 'Teknik SEO denetiminde neye bakılır',
            paragraphs: [
                'Teknik SEO denetimi tek bir soruya cevap arar: Google önemli sayfaları bulabiliyor, okuyabiliyor ve dizine alabiliyor mu, hem de doğru sayfaları mı alıyor? Denetimde şu listeyi sırayla geçerim.',
            ],
            list: [
                'Dizine eklenebilirlik: hangi adresler dizinde, hangileri dışarıda ve bu senin istediğinle örtüşüyor mu.',
                'Canonical ve hreflang: her sayfa için net bir canonical, çok dilli sitelerde doğru dil alternatifleri.',
                'Site haritası: yalnızca dizine alınabilir, canonical adresler; güncel ve Search Console’a gönderilmiş.',
                'İç linkler: önemli sayfalara birkaç tıkta ulaşılıyor, hiçbir sayfa kendisine link verilmeden ortada kalmıyor.',
                'Hız ve Core Web Vitals: LCP, INP ve CLS için gerçek kullanıcı verisi, ana şablonları neyin yavaşlattığı.',
                'JavaScript ile çizilen sayfalar: tarayıcıda çizilen içerik, tarayıcı botunun ilk çektiği ham HTML’de boş görünebilir.',
                'Yapılandırılmış veri: sayfada görünenle uyuşan, geçerli JSON-LD.',
                'robots.txt: önemli hiçbir şey engellenmemiş; yapay zekâ botları için kurallar bilinçli bir seçim.',
            ],
        },
        {
            h2: 'Google AI Overviews, ChatGPT ve Perplexity için ne değişti',
            paragraphs: [
                'Bir sayfayı Google’da sıralayan şeylerin çoğu onu yapay zekâ aramasında da kullanılabilir yapar. Alıntı garantisi veren gizli bir işaretleme yok, kimse de bunu vaat edemez. Birkaç pratik şey gerçekten fark eder.',
                'Sayfanın başına kısa ve doğrudan bir cevap koy. Yapay zekâ cevapları genelde kendi başına anlamlı bir ya da iki cümleyi alıntılar; sayfanın girişi şeyin ne olduğunu, kime göre olduğunu ve ana bilgiyi söylemeli. Sayfayı JavaScript’siz okunabilir tut: içerik sunucunun gönderdiği HTML’de olmalı, çünkü birçok yapay zekâ botu betik çalıştırmaz. Ve robots.txt’ye bak: Googlebot’u ya da bir yapay zekâ botunu yanlışlıkla, çoğu zaman CDN ya da güvenlik duvarı düzeyinde engellemek, seni o kaynaktan siler.',
                'Bunun ötesi eski iş: gerçek bir soruyu alternatiflerinden daha iyi cevaplayan sayfalar ve bir konusu olduğu belli olan bir site. Bunu ayrı bir hizmet olarak satmıyorum, denetimin içinde yapıyorum.',
            ],
        },
        {
            h2: 'Türkiye’de SEO fiyatları neye göre değişir',
            paragraphs: [
                '“SEO ne kadar” sorusunun dürüst tek bir cevabı yok, çünkü iş siteye göre değişiyor. Fiyatı en çok şunlar oynatıyor.',
            ],
            list: [
                'Sitenin büyüklüğü ve durumu: temiz kurulmuş 20 sayfalık bir site ile binlerce adresi ve kopyası olan bir mağaza aynı iş değil.',
                'Anahtar kelimelerin rekabeti: büyük markaların hedeflediği bir arama için, rekabeti az bir aramadan çok daha fazlası gerekir.',
                'Ne kadar içerik gerektiği: aylık makale sayısı en büyük değişken maliyet.',
                'Düzeltmelerin yazılım gerektirip gerektirmediği: canonical, yönlendirme ve şablon değişiklikleri zaman alır; o kısmı kendim yaparım.',
                'İşi kimin yaptığı: bireysel danışmanın fiyatında hesap yöneticisi katmanı yok, ajanslarda var.',
                'Sabit fiyat mı saatlik mi: ben yazılı kapsam için sabit fiyat veririm, toplamı baştan bilirsin.',
            ],
        },
        ],
        faq: {
            h2: 'SEO danışmanlığı sık sorulan sorular',
            items: [
                {
                    q: 'SEO fiyatları ne kadar?',
                    a: 'Tek seferlik teknik SEO denetimi 2.000 TL, aylık SEO 6.000 TL, aylık SEO Plus 12.000 TL. Dizin işleri ve makale ayrı paketler: dizin teşhisi 1.000 TL, SEO makale 250 TL’den başlıyor. Kapsam ve toplam tutar iş başlamadan yazılı netleşir.',
                },
                {
                    q: 'Teknik SEO denetimi ile aylık SEO arasındaki fark ne?',
                    a: 'Denetim, öncelik sıralı düzeltme listesiyle tek seferlik bir teşhis. Aylık SEO denetimi, düzeltmeleri, dizine almayı ve her ay dört araştırılmış makaleyi içerir. Düzeltmeleri sen ya da geliştiricin yapacaksan denetim, işin yapılmasını istiyorsan aylık SEO.',
                },
                {
                    q: 'SEO ne kadar sürede sonuç verir?',
                    a: 'Genelde dizine alma birkaç haftada, trafik birkaç ayda düzelir. Kendi sitelerim üç ayda aylık 932 Google tıklamasından 12.434’e çıktı ama bu siteye ve rekabete bağlı; seninki için söz veremem.',
                },
                {
                    q: 'Sayfam neden “Tarandı - şu anda dizine eklenmedi” diyor?',
                    a: 'Google sayfayı çekti ama şimdilik dizine eklemeye değer bulmadı. Genelde ince ya da başka sayfalara benzeyen içerik, zayıf iç link ya da sitenin genel kalitesi yüzünden olur. Sayfayı ve ona verilen linkleri düzelt, sonra dizine ekleme isteğini tekrar tekrar değil bir kez gönder.',
                },
                {
                    q: 'Google dizine ekleme sorunlarını da çözüyor musun?',
                    a: 'Evet. Dizin teşhisi 1.000 TL, teşhis ve düzeltme 3.000 TL, 30 gün takip 5.500 TL. Teşhiste Search Console’daki her durum için neden ve çözüm yazılı verilir; düzeltmeyi istersen ben yaparım.',
                },
                {
                    q: 'Sıralama garantisi veriyor musun?',
                    a: 'Hayır, garanti verenlere de temkinli yaklaş. Sıralama rekabete, siteye ve Google’ın kararlarına bağlı. Söz verdiğim şey yazılı kapsam ve her ay sade rakamlarla bir rapor.',
                },
                {
                    q: 'SEO’yu kendim yapabilir miyim, SEO uzmanı şart mı?',
                    a: 'Temelini öğrenmek mümkün: işe yarar sayfalar yaz, dizin sorunlarını düzelt, sayfalarını birbirine bağla. Danışman teşhiste ve teknik düzeltmede zaman kazandırır. Önce neyi yapacağını öğrenmenin en ucuz yolu denetim.',
                },
                {
                    q: 'Benden hangi erişimleri istiyorsun?',
                    a: 'Asıl olarak Search Console’a salt okunur erişim; bir de siteyi değiştirebilmek ya da bunu yapacak bir geliştirici. Şifrelerine ihtiyacım yok, hesaplarını devralmam.',
                },
            ],
        },
        cta: {
            h2: 'Sitenden bahset',
            text: 'Site adresini ve Google’dan ne beklediğini yaz. Sana uyan paketi söylerim, uymuyorsa dürüstçe hayır derim.',
            whatsappText: 'Merhaba, eguven.dev üzerinden ulaşıyorum. Sitem için SEO danışmanlığını konuşmak istiyorum: (site adresi).',
        },
        keywords: {
            primary: ['seo danışmanlığı', 'seo danışmanı'],
            secondary: [
                'seo hizmeti',
                'seo uzmanı',
                'seo fiyatları',
                'aylık seo fiyatları',
                'seo analizi',
                'teknik seo',
                'seo uyumlu makale',
                'google dizine ekleme',
                'freelance seo',
            ],
        },
    },
} satisfies Service;
