import type { Service } from '../types';

export default {
    id: 'meta-ads',
    related: ['google-ads', 'social', 'ai-assistant'],
    en: {
        slug: 'meta-ads-management',
        name: 'Meta ads management',
        serviceType: 'Meta ads management',
        title: 'Meta Ads Management: Facebook and Instagram Ads',
        description:
            'Meta ads management for Facebook and Instagram: Pixel and Conversions API, tested creatives, WhatsApp ads, weekly report. Flat monthly fee, ad budget separate.',
        h1: 'Meta ads management for Facebook and Instagram, by one person',
        answer:
            "Meta ads management for small businesses and founders: Facebook and Instagram campaigns with Pixel and Conversions API tracking, tested creatives and a weekly report. A flat monthly fee, never a percentage of your ad budget, and the ad account stays yours.",
        intro: [
            "Meta ads run on creatives and on clean data. Most small accounts stall for the same reasons: tracking that only half works, the same ad shown until people stop seeing it, and no way to tell whether a lead turned into a sale. I fix the tracking first, then test creatives against each other and report in plain numbers.",
            "I make the short videos and images for the tests myself, with AI tools I build in Klakix, and I tie WhatsApp message ads to a CRM so a conversation can be followed to a sale. I am one person, not an agency, so the person you talk to is the person working in your ad account.",
        ],
        cardLead: 'Facebook and Instagram campaigns with proper tracking, a steady stream of new creatives and a flat monthly fee.',
        forWho: {
            h2: 'Who Meta ads management fits',
            fits: [
                'You sell to people who were not searching for you yet: a product, an app, a course, a local service people discover by scrolling.',
                'Your leads arrive by WhatsApp, Instagram messages or a form, and you want to know which ads they came from.',
                'You need a steady supply of new creatives and have no designer or video editor on hand.',
                'You already boost posts or run ads and cannot say which campaign pays for itself.',
            ],
            notFit: [
                'You have no offer, no landing page and no way to answer messages quickly; ads will only make that visible.',
                'You sell something Meta ad policies do not allow.',
                'You want a guaranteed number of leads or a fixed ROAS; nobody honest can promise that.',
                'You want large live-action video shoots; I make short AI-made videos and images for testing.',
            ],
        },
        included: {
            h2: 'What is included in Meta ads management',
            items: [
                {
                    name: 'Ad account and Business Manager setup',
                    text: 'Business Manager, ad account, Page, Instagram account and payment method connected in your name, with clear roles, so you own everything and I work with the access you give me.',
                },
                {
                    name: 'Meta Pixel and Conversions API',
                    text: 'The Pixel runs in the browser and the Conversions API sends the same events from the server, so conversions are counted even when browsers block the Pixel. Events are de-duplicated and tested before launch.',
                },
                {
                    name: 'Campaign structure',
                    text: 'A small number of campaigns around one goal each (leads, messages or sales), with budgets large enough for the ad sets to leave the learning phase instead of being split thin.',
                },
                {
                    name: 'Audiences',
                    text: 'Broad targeting as the starting point, lookalike audiences built from your real customers, and remarketing to people who visited or messaged, kept apart from cold traffic in reporting.',
                },
                {
                    name: 'Creative testing',
                    text: 'Several angles tested against each other with short AI-made videos and images, from Klakix, the video studio I build myself. Weak ads are stopped, new variations replace tired ones.',
                },
                {
                    name: 'WhatsApp click and message ads',
                    text: 'Ads that open a WhatsApp chat. With Pinlyx or your CRM, each conversation is linked to the ad it came from and followed through to a deal.',
                },
                {
                    name: 'Weekly report',
                    text: 'One page: spend, results, cost per result, which creatives work, what I changed and what comes next. Plain numbers.',
                },
            ],
        },
        process: {
            h2: 'How Meta ads management works',
            steps: [
                {
                    title: 'Audit and goals',
                    text: 'You give me access or we set the account up together in your name. I check the Pixel, what is tracked and how leads reach you, and you tell me what a customer is worth.',
                },
                {
                    title: 'Written scope and fixed fee',
                    text: 'Scope and fee in writing before work starts. The ad budget is yours to set and is paid to Meta directly.',
                },
                {
                    title: 'Setup and first creatives',
                    text: 'Tracking first, then campaign structure, audiences and the first batch of creatives. Nothing goes live until a test event shows up in Events Manager.',
                },
                {
                    title: 'Weekly testing',
                    text: 'Every week I review results, stop what does not work, add new creatives and send a short report. Bigger changes are explained before I make them.',
                },
            ],
        },
        pricing: {
            h2: 'Meta ads management pricing',
            intro:
                'I give a written fixed fee after a short look at your account and your market. The management fee is a flat monthly amount, never a percentage of what you spend on ads, and the ad budget is always on top of it.',
            packages: [
                {
                    name: 'Setup',
                    price: null,
                    currency: 'USD',
                    unit: 'once',
                    summary: 'A one-time build of the accounts, the tracking and the first campaigns.',
                    items: [
                        'Business Manager and ad account structure',
                        'Meta Pixel and Conversions API with a tested event list',
                        'First campaigns and audiences',
                        'First batch of creatives, including short AI-made videos',
                        'Short video walkthrough of the finished account',
                    ],
                },
                {
                    name: 'Monthly management',
                    price: null,
                    currency: 'USD',
                    unit: 'month',
                    summary: 'Weekly care of live campaigns, with a report you can read in two minutes.',
                    items: [
                        'Weekly review of results, budgets and audiences',
                        'Creative tests and fresh variations to fight fatigue',
                        'Tracking checks after site or offer changes',
                        'WhatsApp click and message ads, where they fit',
                        'Weekly plain-numbers report',
                    ],
                },
                {
                    name: 'Growth',
                    price: null,
                    currency: 'USD',
                    unit: 'month',
                    summary: 'Several campaigns and remarketing for accounts that have outgrown a single campaign.',
                    items: [
                        'Everything in Monthly management',
                        'Several campaigns by goal or product',
                        'Remarketing and lookalike audiences from your own customer data',
                        'Landing page feedback based on results',
                        'Leads matched to sales when Pinlyx or another CRM is connected',
                    ],
                },
            ],
            note:
                'Fees are quoted in writing after a short look at your account and market, and the scope is fixed before work starts. Ad budget is not included: you pay it straight to Meta, from an ad account you own, with your own payment method. I never take a percentage of your ad spend.',
        },
        proof: {
            h2: 'Evidence from my own ad spend',
            paragraphs: [
                'In a single month I managed about 131,000 TL of ad budget on one of my own products. The September return on ad spend (ROAS) was 2.28.',
                'ROAS is the revenue an ad brings in for every unit spent on it: 2.28 means 2.28 TL of revenue for each 1 TL spent. It is one month on one product and not a promise for yours. Margins, prices and competition decide what a good ROAS is for a business.',
                'I build conversion tracking and landing pages for my own products (Pinlyx, Combup and Klakix) myself. With a CRM connected, I can measure whether a lead that came from an ad turned into a sale, not only whether it clicked.',
            ],
        },
        extra: [
            {
                h2: 'What Instagram ad prices depend on',
                paragraphs: [
                    'People who search for Instagram ad prices usually mix up three separate costs. The ad budget goes to Meta and you choose it. The management fee goes to whoever runs the account. Creative production is the cost of making the videos and images. None of these is a fixed price list, and I will not quote a number for the ad budget that I cannot back up.',
                    'What you pay Meta per result depends on an auction. The usual measures are CPM (cost per thousand impressions) and CPC (cost per click). They move with your industry, your audience, the season, the placement (Feed, Stories, Reels) and, more than most people expect, the quality of the creative.',
                ],
                list: [
                    'Industry and audience: a narrow, competitive audience costs more per impression than a broad one.',
                    'Season: costs rise around holidays and sale periods when more advertisers bid.',
                    'Placement: Feed, Stories and Reels are priced differently and perform differently for different offers.',
                    'Creative quality: ads people stop on and engage with are cheaper to deliver than ads they scroll past.',
                    'Your offer and landing page: they decide how many clicks become leads, which is the cost that matters.',
                ],
            },
            {
                h2: 'Google Ads or Meta ads: which one first',
                paragraphs: [
                    'Google Ads captures demand that already exists: someone typed what you sell. Meta ads create demand: someone is scrolling and sees something they did not know they wanted. Many businesses end up using both, in that order or the reverse.',
                ],
                table: {
                    caption: 'Google Ads (Search) compared with Meta ads (Facebook and Instagram)',
                    head: ['', 'Google Ads (Search)', 'Meta ads'],
                    rows: [
                        ['Where the person is', 'Searching for something right now', 'Scrolling, not looking for you yet'],
                        ['What the ad does', 'Captures existing demand', 'Creates demand and awareness'],
                        ['Works best for', 'Services, local business, products people already name', 'Products and offers that are visual, new or impulse-friendly'],
                        ['What it needs most', 'Good keywords, negatives and a matching landing page', 'A steady supply of fresh creatives and clean tracking'],
                        ['Typical lead path', 'Form, call or WhatsApp click', 'Form, WhatsApp or Instagram message, often needing quick follow-up'],
                        ['Start here if', 'People already search for what you sell', 'People do not know the category yet, or you sell on looks'],
                    ],
                },
            },
            {
                h2: 'Creative fatigue: why a working ad stops working',
                paragraphs: [
                    'Creative fatigue is what happens when the same people see the same ad too often. Response drops while the cost per result climbs, even though nothing in the account was changed.',
                    'The fix is new angles, not new colors: a different problem to open with, a different person speaking, a different first three seconds. A new variation made with AI tools costs hours, not a production week, so tests keep running and tired ads get replaced before they hurt.',
                ],
                list: [
                    'Frequency keeps rising while the click-through rate falls.',
                    'Cost per result climbs week after week on an audience that used to perform.',
                    'Comments turn from questions to complaints about seeing the ad everywhere.',
                    'A new ad in the same ad set suddenly beats the old one by a wide margin.',
                ],
            },
        ],
        faq: {
            h2: 'Meta ads management questions',
            items: [
                {
                    q: 'How much does Meta ads management cost?',
                    a: 'I quote a fixed fee in writing after a short look at your account and market, in three levels: setup, monthly management and growth. The management fee is a flat monthly amount and not a percentage of your ad spend. The ad budget is separate.',
                },
                {
                    q: 'Is the ad budget included?',
                    a: 'No. The ad budget is always on top of my fee, and you pay it directly to Meta from an ad account that you own, with your own payment method. I do not hold your card or take a share of your spend.',
                },
                {
                    q: 'Do you guarantee results?',
                    a: 'No, and be wary of anyone who does. What I can show is my own number: a September ROAS of 2.28 on one of my products, from about 131,000 TL of ad budget that month. I report yours in the same plain way every week.',
                },
                {
                    q: 'Do you run Instagram ads as well as Facebook ads?',
                    a: 'Yes. Both run from the same Meta ad account, and Instagram placements such as Feed, Stories and Reels are part of the same campaigns. That is what Meta ads management covers.',
                },
                {
                    q: 'What are the Meta Pixel and the Conversions API?',
                    a: 'The Pixel is a piece of code in your site that reports actions such as a form submission to Meta. The Conversions API sends the same events from your server, so they are still counted when a browser blocks the Pixel. I set up both and test them before launch.',
                },
                {
                    q: 'Can you connect WhatsApp messages to sales?',
                    a: 'Yes. With ads that open a WhatsApp chat, and Pinlyx or another CRM behind them, each conversation can be linked to the ad that started it and followed to a deal, so you see cost per sale and not only cost per message.',
                },
                {
                    q: 'Who makes the creatives, and who owns the account?',
                    a: 'I make the short videos and images for testing with AI tools, including my own Klakix. You own the ad account, Business Manager and data from day one; I work in them with the access you give me. Scope and terms are written before work starts.',
                },
            ],
        },
        cta: {
            h2: 'Tell me about your Meta ads',
            text: 'Describe what you sell, what you spend now and how leads reach you. I will reply with an honest view and a written fixed fee.',
            whatsappText: 'Hi, I found you through eguven.dev. I would like to talk about Meta ads management.',
        },
        keywords: {
            primary: ['meta ads management', 'instagram ads management'],
            secondary: ['meta ads agency', 'facebook ads management pricing'],
        },
    },
    tr: {
        slug: 'meta-reklam-yonetimi',
        name: 'Meta reklam yönetimi',
        serviceType: 'Meta reklam yönetimi',
        title: 'Meta Reklam Yönetimi: Facebook ve Instagram Reklamları',
        description:
            'Meta reklam yönetimi: Facebook ve Instagram reklamları, Pixel ve dönüşüm API’si, kreatif testi, WhatsApp reklamları, haftalık rapor. Sabit ücret, bütçe ayrı.',
        h1: 'Meta reklam yönetimi: Facebook ve Instagram reklamlarını tek kişi yönetir',
        answer:
            "Küçük işletmeler için Meta reklam yönetimi: Facebook ve Instagram kampanyaları, Pixel ve dönüşüm API’si kurulumu, kreatif testi ve haftalık rapor. Kurulum 2.500 TL, aylık yönetim 7.000 TL; reklam bütçesi hariç.",
        intro: [
            "Meta reklamları kreatife ve temiz veriye dayanır. Küçük hesaplar genelde aynı yerlerde tıkanır: yarım çalışan takip, insanlar görmez olana kadar gösterilen aynı reklam ve bir adayın satışa dönüp dönmediğini bilememek. Önce takibi düzeltirim, sonra kreatifleri birbirine karşı denerim ve sade rakamlarla raporlarım.",
            "Testler için kısa videoları ve görselleri kendim üretiyorum; kendi geliştirdiğim Klakix’teki yapay zekâ araçlarını kullanıyorum. WhatsApp mesaj reklamlarını da CRM’e bağlarım, böylece bir konuşma satışa kadar izlenebilir. Ajans değilim; reklam hesabında çalışan kişiyle konuştuğun kişi aynı.",
        ],
        cardLead: 'Düzgün takip, sürekli yenilenen kreatifler ve sabit aylık ücretle Facebook ve Instagram kampanyaları.',
        forWho: {
            h2: 'Meta reklam yönetimi kime uygun',
            fits: [
                'Seni henüz aramayan insanlara satıyorsun: kaydırırken keşfedilen bir ürün, uygulama, kurs ya da yerel hizmet.',
                'Adayların WhatsApp, Instagram mesajı ya da formla geliyor ve hangi reklamdan geldiklerini bilmek istiyorsun.',
                'Sürekli yeni kreatife ihtiyacın var ve yanında tasarımcı ya da video editörü yok.',
                'Zaten gönderi öne çıkarıyor ya da reklam veriyorsun ama hangi kampanyanın kendini ödediğini söyleyemiyorsun.',
            ],
            notFit: [
                'Teklifin, iniş sayfan ve mesajlara hızlı cevap verecek düzenin yok; reklam bunu yalnızca görünür kılar.',
                'Meta reklam politikalarının izin vermediği bir şey satıyorsun.',
                'Garantili aday sayısı ya da sabit ROAS istiyorsun; dürüst biri bunu söz veremez.',
                'Büyük canlı çekim videoları istiyorsun; ben test için kısa yapay zekâ videoları ve görseller üretirim.',
            ],
        },
        included: {
            h2: 'Meta reklam yönetimine neler dahil',
            items: [
                {
                    name: 'Reklam hesabı ve Business Manager düzeni',
                    text: 'Business Manager, reklam hesabı, sayfa, Instagram hesabı ve ödeme yöntemi senin adına, net rollerle bağlanır; her şey senin olur, ben verdiğin erişimle çalışırım.',
                },
                {
                    name: 'Meta Pixel ve dönüşüm API’si',
                    text: 'Pixel tarayıcıda çalışır, dönüşüm API’si (Conversions API) aynı olayları sunucudan gönderir; böylece tarayıcılar Pixel’i engellese de dönüşümler sayılır. Olaylar tekilleştirilir ve yayından önce test edilir.',
                },
                {
                    name: 'Kampanya yapısı',
                    text: 'Her biri tek hedefli (aday, mesaj ya da satış) az sayıda kampanya; reklam setleri bütçe ince bölünmesin, öğrenme aşamasını geçebilsin diye yeterli bütçeyle kurulur.',
                },
                {
                    name: 'Kitleler',
                    text: 'Başlangıç noktası geniş hedefleme; gerçek müşterilerinden kurulan benzer kitleler; siteyi ziyaret eden ya da mesaj atanlara yeniden pazarlama. Raporlamada soğuk trafikten ayrı tutulur.',
                },
                {
                    name: 'Kreatif testi',
                    text: 'Birkaç farklı yaklaşım, kendi geliştirdiğim video stüdyosu Klakix ile üretilen kısa yapay zekâ videoları ve görsellerle birbirine karşı denenir. Zayıf reklamlar durdurulur, yorulanların yerine yenileri gelir.',
                },
                {
                    name: 'WhatsApp’a tıklama ve mesaj reklamları',
                    text: 'WhatsApp sohbetini açan reklamlar. Pinlyx ya da CRM’inle her konuşma çıktığı reklama bağlanır ve fırsata kadar izlenir.',
                },
                {
                    name: 'Haftalık rapor',
                    text: 'Tek sayfa: harcama, sonuç, sonuç başına maliyet, hangi kreatiflerin çalıştığı, ne değiştirdiğim ve sırada ne var. Sade rakamlar.',
                },
            ],
        },
        process: {
            h2: 'Meta reklam yönetimi nasıl işler',
            steps: [
                {
                    title: 'İnceleme ve hedef',
                    text: 'Bana erişim verirsin ya da hesabı senin adına birlikte kurarız. Pixel’e, neyin takip edildiğine ve adayların sana nasıl ulaştığına bakarım; bir müşterinin sana ne kadar değer getirdiğini sen anlatırsın.',
                },
                {
                    title: 'Yazılı kapsam ve sabit ücret',
                    text: 'Kapsam ve ücret iş başlamadan yazılı netleşir. Reklam bütçesini sen belirlersin, doğrudan Meta’ya ödenir.',
                },
                {
                    title: 'Kurulum ve ilk kreatifler',
                    text: 'Önce takip, sonra kampanya yapısı, kitleler ve ilk kreatif seti. Olay Yöneticisi’nde deneme olayı görünmeden hiçbir şey yayına girmez.',
                },
                {
                    title: 'Haftalık test',
                    text: 'Her hafta sonuçlara bakarım, işe yaramayanı durdururum, yeni kreatif eklerim ve kısa bir rapor gönderirim. Büyük değişiklikleri yapmadan önce anlatırım.',
                },
            ],
        },
        pricing: {
            h2: 'Meta reklam yönetimi fiyatları',
            intro:
                'Üç kademe var: kurulum, aylık yönetim ve büyüme. Yönetim ücreti sabit bir aylık tutardır, harcadığın reklam tutarının yüzdesi değildir; reklam bütçesi her zaman bunun dışındadır.',
            packages: [
                {
                    name: 'Kurulum',
                    price: 2500,
                    currency: 'TRY',
                    unit: 'once',
                    summary: 'Hesapların, takibin ve ilk kampanyaların tek seferlik kurulumu.',
                    items: [
                        'Business Manager ve reklam hesabı düzeni',
                        'Meta Pixel ve dönüşüm API’si, test edilmiş olay listesiyle',
                        'İlk kampanyalar ve kitleler',
                        'Kısa yapay zekâ videoları dahil ilk kreatif seti',
                        'Biten hesabın kısa video anlatımı',
                    ],
                },
                {
                    name: 'Aylık yönetim',
                    price: 7000,
                    currency: 'TRY',
                    unit: 'month',
                    summary: 'Yayındaki kampanyaların haftalık bakımı ve iki dakikada okunan bir rapor.',
                    items: [
                        'Sonuçların, bütçelerin ve kitlelerin haftalık incelemesi',
                        'Kreatif yorgunluğuyla savaşmak için kreatif testleri ve yeni varyasyonlar',
                        'Site ya da teklif değişikliklerinden sonra takip kontrolü',
                        'Uygunsa WhatsApp’a tıklama ve mesaj reklamları',
                        'Sade rakamlarla haftalık rapor',
                    ],
                },
                {
                    name: 'Büyüme',
                    price: 15000,
                    currency: 'TRY',
                    unit: 'month',
                    summary: 'Tek kampanyayı aşmış hesaplar için çok kampanya ve yeniden pazarlama.',
                    items: [
                        'Aylık yönetimdeki her şey',
                        'Hedefe ya da ürüne göre birden çok kampanya',
                        'Kendi müşteri verinden yeniden pazarlama ve benzer kitleler',
                        'Sonuçlara dayalı iniş sayfası geri bildirimi',
                        'Pinlyx ya da başka bir CRM bağlıysa adayların satışla eşleştirilmesi',
                    ],
                },
            ],
            note:
                'Fiyatlar TL’dir ve reklam bütçesi hariçtir: reklam bütçesini sahibi olduğun reklam hesabından, kendi ödeme yöntemini kullanarak doğrudan Meta’ya ödersin. Reklam harcamandan yüzde almam. Kapsam iş başlamadan yazılı netleşir.',
        },
        proof: {
            h2: 'Kendi reklam harcamamdan kanıt',
            paragraphs: [
                'Kendi ürünlerimden birinde tek ayda yaklaşık 131.000 TL reklam bütçesi yönettim. Eylül ayı reklam harcaması getirisi (ROAS) 2,28 oldu.',
                'ROAS, reklama harcanan her 1 TL karşılığında reklamdan gelen gelirdir: 2,28, harcanan 1 TL’ye 2,28 TL gelir demek. Bu tek bir ayda tek bir ürünün sonucu, seninki için verilmiş söz değil. İyi bir ROAS’ın kaç olduğunu kâr marjı, fiyatlar ve rekabet belirler.',
                'Kendi ürünlerim Pinlyx, Combup ve Klakix için dönüşüm takibini ve iniş sayfalarını kendim kuruyorum. CRM bağlıyken reklamdan gelen adayın satışa dönüp dönmediğini ölçebiliyorum; yalnızca tıklayıp tıklamadığını değil.',
            ],
        },
        extra: [
            {
                h2: 'Instagram reklam fiyatları neye göre değişir',
                paragraphs: [
                    'Instagram reklam fiyatlarını arayanlar çoğu zaman üç ayrı maliyeti karıştırıyor. Reklam bütçesi Meta’ya gider ve onu sen belirlersin. Yönetim ücreti hesabı yöneten kişiye gider. Kreatif üretimi ise video ve görselleri yapmanın maliyetidir. Bunların hiçbiri sabit bir fiyat listesi değil; ben de arkasında duramayacağım bir bütçe rakamı vermem.',
                    'Meta’ya sonuç başına ne ödeyeceğin bir müzayedeye bağlı. Sık kullanılan ölçüler bin gösterim başına maliyet (CPM) ve tıklama başına maliyettir (CPC). Bunlar sektörüne, kitlene, mevsime, yerleşime (Akış, Hikâyeler, Reels) ve çoğu kişinin tahmin ettiğinden fazla olarak kreatifin kalitesine göre oynar.',
                ],
                list: [
                    'Sektör ve kitle: dar ve rekabetli bir kitle, geniş bir kitleden daha pahalıya gösterim alır.',
                    'Mevsim: bayram ve indirim dönemlerinde daha çok reklamveren teklif verdiği için maliyetler yükselir.',
                    'Yerleşim: Akış, Hikâyeler ve Reels farklı fiyatlanır, farklı tekliflerde farklı sonuç verir.',
                    'Kreatif kalitesi: insanların durup baktığı reklamı ulaştırmak, hızla geçip gittikleri reklamdan ucuzdur.',
                    'Teklifin ve iniş sayfan: kaç tıklamanın adaya dönüştüğünü belirler; önemli olan maliyet de bu.',
                ],
            },
            {
                h2: 'Google Ads mi Meta reklam mı: hangisiyle başlamalı',
                paragraphs: [
                    'Google Ads var olan talebi yakalar: biri sattığın şeyi aramıştır. Meta reklamları talep yaratır: biri kaydırırken var olduğunu bilmediği bir şey görür. Birçok işletme sonunda ikisini de kullanır; sıra değişebilir.',
                ],
                table: {
                    caption: 'Google Ads (arama ağı) ve Meta reklamları (Facebook ve Instagram) karşılaştırması',
                    head: ['', 'Google Ads (arama ağı)', 'Meta reklamları'],
                    rows: [
                        ['İnsan nerede', 'O anda bir şey arıyor', 'Kaydırıyor, seni henüz aramıyor'],
                        ['Reklam ne yapar', 'Var olan talebi yakalar', 'Talep ve bilinirlik yaratır'],
                        ['En çok kime uyar', 'Hizmet, yerel işletme, insanların adıyla aradığı ürünler', 'Görsel, yeni ya da anlık alıma uygun ürün ve teklifler'],
                        ['En çok neye ihtiyaç duyar', 'İyi anahtar kelimeler, negatifler ve uyumlu iniş sayfası', 'Sürekli yeni kreatif ve temiz takip'],
                        ['Tipik aday yolu', 'Form, arama ya da WhatsApp tıklaması', 'Form, WhatsApp ya da Instagram mesajı; çoğu zaman hızlı takip ister'],
                        ['Buradan başla', 'İnsanlar sattığın şeyi zaten arıyorsa', 'İnsanlar kategoriyi henüz bilmiyorsa ya da görünüşle satıyorsan'],
                    ],
                },
            },
            {
                h2: 'Kreatif yorgunluğu: çalışan reklam neden çalışmayı bırakır',
                paragraphs: [
                    'Kreatif yorgunluğu, aynı insanların aynı reklamı çok sık görmesidir. Hesapta hiçbir şey değişmemiş olsa bile tepki düşer, sonuç başına maliyet yükselir.',
                    'Çözüm yeni renk değil yeni yaklaşım: açılışta farklı bir sorun, konuşan farklı bir kişi, farklı ilk üç saniye. Yapay zekâ araçlarıyla üretilen yeni bir varyasyon bir prodüksiyon haftası değil birkaç saat sürer; testler durmaz, yorulan reklamlar zarar vermeden değiştirilir.',
                ],
                list: [
                    'Gösterim sıklığı artarken tıklama oranı düşer.',
                    'Eskiden iyi çalışan bir kitlede sonuç başına maliyet haftadan haftaya yükselir.',
                    'Yorumlar sorulardan, reklamı her yerde görmekten yakınmaya döner.',
                    'Aynı reklam setine konan yeni bir reklam, eskisini bir anda açık farkla geçer.',
                ],
            },
        ],
        faq: {
            h2: 'Meta reklam yönetimi hakkında sorular',
            items: [
                {
                    q: 'Meta reklam yönetimi ne kadar tutar?',
                    a: 'Kurulum tek seferlik 2.500 TL, aylık yönetim ayda 7.000 TL, çok kampanyalı büyüme paketi ayda 15.000 TL. Ücret sabittir, reklam harcamanın yüzdesi değildir. Reklam bütçesi bu tutarların dışındadır.',
                },
                {
                    q: 'Reklam bütçesi fiyata dahil mi?',
                    a: 'Hayır. Reklam bütçesi her zaman ücretimin üstüne eklenir ve sahibi olduğun reklam hesabından kendi ödeme yöntemini kullanarak doğrudan Meta’ya ödenir. Kartını ben tutmam, harcamandan pay almam.',
                },
                {
                    q: 'Sonuç garantisi veriyor musun?',
                    a: 'Hayır; garanti verenlere de temkinli yaklaş. Gösterebildiğim şey kendi rakamım: o ay yaklaşık 131.000 TL reklam bütçesiyle, kendi ürünlerimden birinde Eylül ROAS’ı 2,28. Seninkini de her hafta aynı sadelikte raporlarım.',
                },
                {
                    q: 'Instagram reklam yönetimi ile Facebook reklamları ayrı mı?',
                    a: 'Hayır. İkisi aynı Meta reklam hesabından yürür; Akış, Hikâyeler ve Reels gibi Instagram yerleşimleri aynı kampanyaların parçasıdır. Meta reklam yönetimi ikisini birden kapsar.',
                },
                {
                    q: 'Meta Pixel ve dönüşüm API’si nedir?',
                    a: 'Pixel, sitendeki bir kod parçasıdır ve form gönderimi gibi eylemleri Meta’ya bildirir. Dönüşüm API’si (Conversions API) aynı olayları sunucundan gönderir; bir tarayıcı Pixel’i engellese bile olaylar sayılır. İkisini de kurarım ve yayından önce test ederim.',
                },
                {
                    q: 'WhatsApp mesajlarını satışa bağlayabiliyor musun?',
                    a: 'Evet. WhatsApp sohbetini açan reklamlarla ve arkasında Pinlyx ya da başka bir CRM ile her konuşma onu başlatan reklama bağlanıp fırsata kadar izlenebilir; mesaj başına değil satış başına maliyeti görürsün.',
                },
                {
                    q: 'Kreatifleri kim yapıyor, hesap kimin?',
                    a: 'Test için kısa videoları ve görselleri yapay zekâ araçlarıyla, kendi Klakix’im dahil, ben üretirim. Reklam hesabı, Business Manager ve veriler ilk günden senin; ben verdiğin erişimle içlerinde çalışırım. Kapsam ve koşullar iş başlamadan yazılı netleşir.',
                },
            ],
        },
        cta: {
            h2: 'Meta reklamlarını anlat',
            text: 'Ne sattığını, şu an ne harcadığını ve adayların sana nasıl ulaştığını yaz. Dürüst bir görüş ve yazılı sabit ücretle dönerim.',
            whatsappText: 'Merhaba, eguven.dev üzerinden ulaşıyorum. Meta reklam yönetimi hakkında konuşmak istiyorum.',
        },
        keywords: {
            primary: ['meta reklam yönetimi', 'instagram reklam fiyatları'],
            secondary: ['instagram reklam yönetimi', 'instagram reklam ajansı', 'meta reklam ajansı', 'facebook reklam yönetimi'],
        },
    },
} satisfies Service;
