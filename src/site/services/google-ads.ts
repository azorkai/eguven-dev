import type { Service } from '../types';

export default {
    id: 'google-ads',
    related: ['meta-ads', 'seo', 'crm'],
    en: {
        slug: 'google-ads-management',
        name: 'Google Ads management',
        serviceType: 'Google Ads management',
        title: 'Google Ads Management for Small Businesses',
        description:
            'Google Ads management by one person: account structure, conversion tracking, negative keywords and a weekly report. Flat monthly fee, ad budget separate.',
        h1: 'Google Ads management by the person who runs your campaigns',
        answer:
            "Google Ads management for small businesses and founders, mostly Search campaigns: account structure, conversion tracking, ad copy and a weekly report. A flat monthly fee, never a percentage of your ad budget, and the ad account stays yours.",
        intro: [
            "Most small accounts lose money in the same few places: broad keywords with no negative keywords, conversion tracking that was never set up properly, and campaigns nobody looks at after launch. I fix those in that order, and every week I tell you in plain language what the numbers say.",
            "Here, Google Ads mostly means Search: people who already typed what you sell. If Performance Max or Shopping fits your catalogue, I set those up too, on top of the same tracking. I am one person, not an agency, so the person you talk to is the person working in your account.",
        ],
        cardLead: 'Search campaigns built around conversions you can count, managed for a flat monthly fee.',
        forWho: {
            h2: 'Who Google Ads management fits',
            fits: [
                'You sell something people already search for: a service, a local business or a product catalogue.',
                'You have a site or landing page that can take a call, a form or a WhatsApp message.',
                'You want one person who sets the account up, runs it and explains it, instead of an account manager.',
                'You already spend on Google Ads and cannot tell which clicks became customers.',
            ],
            notFit: [
                'You have no site and no clear offer yet; a campaign cannot fix that, and a landing page comes first.',
                'Your goal is awareness only, with no way to count a lead or a sale.',
                'You want a guaranteed number of leads or a fixed ROAS; nobody honest can promise that.',
                'You need a team running dozens of accounts in many markets at once.',
            ],
        },
        included: {
            h2: 'What is included in Google Ads management',
            items: [
                {
                    name: 'Account structure',
                    text: 'Campaigns and ad groups split by what people search for and what you want them to do, so budget and reporting follow your business and not the other way round.',
                },
                {
                    name: 'Keyword and negative keyword lists',
                    text: 'Keywords chosen from real search terms, with match types picked on purpose. A negative keyword list is built on day one and extended every week.',
                },
                {
                    name: 'Ad copy',
                    text: "Responsive search ads written around the searcher's question, with headlines tested against each other and assets such as sitelinks and callouts filled in properly.",
                },
                {
                    name: 'Conversion tracking',
                    text: 'Google tag, GA4 and enhanced conversions, so form submissions, calls and WhatsApp clicks count as conversions. I check a test conversion before anything goes live.',
                },
                {
                    name: 'Bidding strategy and budget',
                    text: 'A bidding strategy that matches how much conversion data the account has, and a daily budget moved toward what earns. Automated bidding waits until there is data for it.',
                },
                {
                    name: 'Search terms cleanup',
                    text: 'Every week I read the search terms report, add negatives for the waste and promote the terms that convert.',
                },
                {
                    name: 'Performance Max and Shopping, when they fit',
                    text: 'A product feed and asset groups if you sell a catalogue, under the same conversion tracking and reported separately from Search.',
                },
                {
                    name: 'Weekly report',
                    text: 'One page: spend, conversions, cost per conversion, what I changed and what I will change next. Plain numbers, not a pile of dashboard screenshots.',
                },
            ],
        },
        process: {
            h2: 'How Google Ads management works',
            steps: [
                {
                    title: 'Audit and goals',
                    text: 'You give me access, or we open a new account in your name, and you tell me what a good lead is worth. I check what is tracked and what is not.',
                },
                {
                    title: 'Written scope and fixed fee',
                    text: 'Scope and fee in writing before work starts. The ad budget is yours to set and is paid to Google directly.',
                },
                {
                    title: 'Setup and launch',
                    text: 'Tracking first, then structure, keywords, negatives and ads. Nothing goes live until a test conversion shows up.',
                },
                {
                    title: 'Weekly rhythm',
                    text: 'Search terms, bids, budget and ads are reviewed every week with a short report. Bigger changes are explained before I make them.',
                },
            ],
        },
        pricing: {
            h2: 'Google Ads management pricing',
            intro:
                'I give a written fixed fee after a short look at your account and your market. The management fee is a flat monthly amount, never a percentage of what you spend on ads, and the ad budget is always on top of it.',
            packages: [
                {
                    name: 'Setup',
                    price: null,
                    currency: 'USD',
                    unit: 'once',
                    summary: 'A one-time build of the account, the tracking and the first campaigns.',
                    items: [
                        'Account structure and first Search campaigns',
                        'Conversion tracking with Google tag, GA4 and enhanced conversions',
                        'Keyword list and starting negative keyword list',
                        'First set of responsive search ads',
                        'Short video walkthrough of the finished account',
                    ],
                },
                {
                    name: 'Monthly management',
                    price: null,
                    currency: 'USD',
                    unit: 'month',
                    summary: 'Weekly care of a live account, with a report you can read in two minutes.',
                    items: [
                        'Weekly search terms review and negative keywords',
                        'Bid and daily budget adjustments',
                        'Ad copy tests and asset upkeep',
                        'Conversion tracking checks after site changes',
                        'Weekly plain-numbers report',
                    ],
                },
                {
                    name: 'Growth',
                    price: null,
                    currency: 'USD',
                    unit: 'month',
                    summary: 'Several campaigns and remarketing for accounts that have outgrown one campaign.',
                    items: [
                        'Everything in Monthly management',
                        'Several campaigns, including Performance Max or Shopping where they fit',
                        'Remarketing audiences and campaigns',
                        'Landing page feedback based on conversion data',
                        'Leads matched to sales when a CRM is connected',
                    ],
                },
            ],
            note:
                'Fees are quoted in writing after a short look at your account and market, and the scope is fixed before work starts. Ad budget is not included: you pay it straight to Google, from an ad account you own, with your own payment method. I never take a percentage of your ad spend.',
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
                h2: 'How Google Ads management fees are calculated',
                paragraphs: [
                    'Management fees usually take one of two shapes: a flat monthly fee, or a percentage of the ad spend. With a percentage, the fee grows when your budget grows, whether or not your results do. With a flat fee, my interest is in cutting waste, even when that lowers spend.',
                    'I work with a flat monthly fee. Your ad budget is a separate amount that goes to Google, never to me.',
                ],
                table: {
                    caption: 'Three amounts that get mixed up when you compare quotes',
                    head: ['Amount', 'Who gets it', 'What to check'],
                    rows: [
                        ['Flat monthly management fee', 'The person managing the account', 'The scope: how many campaigns, how often you get a report, what is not included.'],
                        ['Percentage of ad spend', 'The person managing the account', 'Whether cutting wasted spend lowers their income, and whether there is a minimum fee.'],
                        ['Ad budget (clicks)', 'Google', 'That the ad account and the payment method are yours, not the manager\'s.'],
                    ],
                },
            },
            {
                h2: 'Five signs your Google Ads account is wasting money',
                list: [
                    'Conversions are not tracked, or every page view counts as one, so the account cannot tell good clicks from bad ones.',
                    'Nobody has opened the search terms report, and a large share of spend goes to words you would never choose.',
                    'One campaign holds everything, all products and all locations on one budget, so your best searches and your worst compete for the same money.',
                    'Broad match keywords run on automated bidding with no negative keyword list behind them.',
                    'Nobody can tell you the cost of a lead, only the cost per click.',
                ],
                paragraphs: ['If two or more of these are true, the account is probably paying for clicks it should not.'],
            },
            {
                h2: 'Can you manage Google Ads yourself?',
                paragraphs: [
                    'Yes, and with a small budget and one product it can be a reasonable choice. Google gives you the tools and the basics can be learned. Owners lose money in the weekly work: reading search terms, adding negatives, checking that tracking still works after a site change. That work is dull, and it is where most of the waste sits.',
                    'A manager starts to make sense when your time is worth more than the fee, when the account has more than a couple of campaigns, or when you cannot yet measure conversions. If you are not sure, tell me what you spend and what you sell, and I will say plainly whether ongoing management is worth it for you.',
                ],
            },
            {
                h2: 'What happens in the first 30 days',
                list: [
                    'Week 1: access, tracking audit and goals. The conversions that matter are defined and tested.',
                    'Week 2: structure, keywords, negatives and ads are built, and campaigns launch once a test conversion is recorded.',
                    'Week 3: the first real search terms report. Negatives are added and the first bid and budget corrections are made.',
                    'Week 4: the first weeks are compared. I tell you what works, what to stop and whether the budget should go up or down.',
                ],
                paragraphs: [
                    'Google needs time and conversions to learn, so the first weeks are about collecting clean data. I will say that, rather than promise a result on day 30.',
                ],
            },
        ],
        faq: {
            h2: 'Google Ads management questions',
            items: [
                {
                    q: 'How much does Google Ads management cost?',
                    a: 'I quote a fixed fee in writing after a short look at your account and market, in three levels: setup, monthly management and growth. The management fee is a flat monthly amount and not a percentage of your ad spend. The ad budget is separate.',
                },
                {
                    q: 'Is the ad budget included?',
                    a: 'No. The ad budget is always on top of my fee, and you pay it directly to Google from an ad account that you own, with your own payment method. I do not hold your card or take a share of your spend.',
                },
                {
                    q: 'Do you guarantee results?',
                    a: 'No, and be wary of anyone who does. What I can show is my own number: a September ROAS of 2.28 on one of my products, from about 131,000 TL of ad budget that month. I report yours in the same plain way every week.',
                },
                {
                    q: 'Are you a Google Ads agency or a freelancer?',
                    a: 'A freelancer. Güven Yazılım is my own company in Istanbul, and the person you talk to is the person working in your account. There is no account manager between us.',
                },
                {
                    q: 'How do you track conversions?',
                    a: 'With the Google tag, GA4 and enhanced conversions. Form submissions, calls and clicks on a WhatsApp button are counted, and I check a test conversion before launch. With a CRM connected, I can also see which leads became sales.',
                },
                {
                    q: 'How long before the ads start working?',
                    a: 'Campaigns can go live within the first one to two weeks, but Google needs conversions to learn. Judge the account after the first full month, not the first week.',
                },
                {
                    q: 'Who owns the account, and can I stop whenever I want?',
                    a: 'You own the ad account, its data and its campaigns from day one; I work in it with the access you give me. Scope and terms are written before work starts, including how to stop.',
                },
            ],
        },
        cta: {
            h2: 'Tell me about your Google Ads account',
            text: 'Describe what you sell, what you spend now and what a customer is worth to you. I will reply with an honest view and a written fixed fee.',
            whatsappText: 'Hi, I found you through eguven.dev. I would like to talk about Google Ads management.',
        },
        keywords: {
            primary: ['google ads management', 'google ads management cost'],
            secondary: [
                'google ads freelancer',
                'google ads consultant',
                'google ads management services',
                'ppc management',
                'ppc management pricing',
            ],
        },
    },
    tr: {
        slug: 'google-ads-yonetimi',
        name: 'Google Ads yönetimi',
        serviceType: 'Google Ads yönetimi',
        title: 'Google Ads Yönetimi: Sabit Aylık Ücret, Bütçe Ayrı',
        description:
            'Google Ads yönetimi: hesap yapısı, dönüşüm takibi, negatif kelimeler, haftalık rapor. Ajans değil, işi yapan kişiyle çalışırsın. Sabit aylık ücret, bütçe ayrı.',
        h1: 'Google Ads yönetimi: kampanyalarını yöneten kişiyle çalış',
        answer:
            "Küçük işletmeler ve kurucular için Google Ads yönetimi: arama ağı kampanyaları, dönüşüm takibi ve haftalık rapor. Kurulum 2.500 TL, aylık yönetim 5.500 TL; reklam bütçesi hariç, harcamandan yüzde almam.",
        intro: [
            "Küçük hesapların parası genelde aynı yerlerde gider: negatif kelimesi olmayan geniş anahtar kelimeler, düzgün kurulmamış dönüşüm takibi ve yayına girdikten sonra kimsenin bakmadığı kampanyalar. Bunları bu sırayla düzeltirim; rakamların ne dediğini de her hafta sade bir dille anlatırım.",
            "Burada Google Ads ağırlıklı olarak arama ağı demek: sattığın şeyi zaten arayan insanlar. Kataloğun uygunsa Performance Max ve alışveriş kampanyalarını da aynı takibin üstüne kurarım. Ajans değilim; hesabında çalışan kişiyle konuştuğun kişi aynı.",
        ],
        cardLead: 'Sayabileceğin dönüşümler üzerine kurulu arama kampanyaları, sabit aylık ücretle yönetilir.',
        forWho: {
            h2: 'Google Ads yönetimi kime uygun',
            fits: [
                'İnsanların zaten aradığı bir şey satıyorsun: hizmet, yerel bir işletme ya da ürün kataloğu.',
                'Arama, form ya da WhatsApp mesajı alabilen bir siten veya iniş sayfan var.',
                'Hesap yöneticisi yerine hesabı kuran, yöneten ve anlatan tek bir kişi istiyorsun.',
                'Zaten Google Ads harcaması yapıyorsun ama hangi tıklamanın müşteriye dönüştüğünü bilmiyorsun.',
            ],
            notFit: [
                'Henüz siten ve net bir teklifin yok; kampanya bunu çözmez, önce iniş sayfası gerekir.',
                'Amacın yalnızca bilinirlik ve bir adayı ya da satışı sayma yolun yok.',
                'Garantili aday sayısı ya da sabit ROAS istiyorsun; dürüst biri bunu söz veremez.',
                'Aynı anda çok pazarda onlarca hesap yürüten bir ekip arıyorsun.',
            ],
        },
        included: {
            h2: 'Google Ads yönetimine neler dahil',
            items: [
                {
                    name: 'Hesap yapısı',
                    text: 'Kampanyalar ve reklam grupları, insanların ne aradığına ve senin onlardan ne istediğine göre ayrılır; bütçe ve rapor işinin düzenini izler, tersi olmaz.',
                },
                {
                    name: 'Anahtar kelime ve negatif kelime listeleri',
                    text: 'Gerçek arama terimlerinden seçilen anahtar kelimeler, bilerek seçilmiş eşleme türleriyle. Negatif kelime listesi ilk gün kurulur, her hafta genişler.',
                },
                {
                    name: 'Reklam metinleri',
                    text: 'Arayanın sorusu etrafında yazılmış duyarlı arama reklamları; başlıklar birbirine karşı denenir, site bağlantıları ve öne çıkan metinler gibi uzantılar (varlıklar) eksiksiz doldurulur.',
                },
                {
                    name: 'Dönüşüm takibi',
                    text: 'Google etiketi, GA4 ve gelişmiş dönüşümler; form gönderimleri, aramalar ve WhatsApp tıklamaları dönüşüm olarak sayılır. Yayına girmeden önce deneme dönüşümünü kontrol ederim.',
                },
                {
                    name: 'Teklif stratejisi ve bütçe',
                    text: 'Hesapta ne kadar dönüşüm verisi varsa ona uygun bir teklif stratejisi ve kazandıran yere kaydırılan günlük bütçe. Otomatik tekliflere veri oluşana kadar geçilmez.',
                },
                {
                    name: 'Arama terimi raporu temizliği',
                    text: 'Her hafta arama terimleri raporunu okurum; boşa giden aramalara negatif kelime eklerim, dönüşen terimleri öne çıkarırım.',
                },
                {
                    name: 'Uygunsa Performance Max ve alışveriş kampanyaları',
                    text: 'Katalog satıyorsan ürün akışı ve varlık grupları; aynı dönüşüm takibinin altında, arama kampanyalarından ayrı raporlanır.',
                },
                {
                    name: 'Haftalık rapor',
                    text: 'Tek sayfa: harcama, dönüşüm, dönüşüm başına maliyet, ne değiştirdiğim ve sırada ne var. Sade rakamlar; panel ekran görüntüsü yığını değil.',
                },
            ],
        },
        process: {
            h2: 'Google Ads yönetimi nasıl işler',
            steps: [
                {
                    title: 'İnceleme ve hedef',
                    text: 'Bana erişim verirsin ya da senin adına yeni bir hesap açarız; iyi bir adayın sana ne kadar değer getirdiğini anlatırsın. Neyin takip edildiğine, neyin edilmediğine bakarım.',
                },
                {
                    title: 'Yazılı kapsam ve sabit ücret',
                    text: 'Kapsam ve ücret iş başlamadan yazılı netleşir. Reklam bütçesini sen belirlersin, doğrudan Google’a ödenir.',
                },
                {
                    title: 'Kurulum ve yayın',
                    text: 'Önce takip, sonra yapı, anahtar kelimeler, negatifler ve reklamlar. Deneme dönüşümü görünmeden hiçbir şey yayına girmez.',
                },
                {
                    title: 'Haftalık ritim',
                    text: 'Arama terimleri, teklifler, bütçe ve reklamlar her hafta kısa bir raporla gözden geçirilir. Büyük değişiklikleri yapmadan önce anlatırım.',
                },
            ],
        },
        pricing: {
            h2: 'Google Ads yönetimi fiyatları',
            intro:
                'Üç kademe var: kurulum, aylık yönetim ve büyüme. Yönetim ücreti sabit bir aylık tutardır, harcadığın reklam tutarının yüzdesi değildir; reklam bütçesi her zaman bunun dışındadır.',
            packages: [
                {
                    name: 'Kurulum',
                    price: 2500,
                    currency: 'TRY',
                    unit: 'once',
                    summary: 'Hesabın, takibin ve ilk kampanyaların tek seferlik kurulumu.',
                    items: [
                        'Hesap yapısı ve ilk arama kampanyaları',
                        'Google etiketi, GA4 ve gelişmiş dönüşümlerle dönüşüm takibi',
                        'Anahtar kelime listesi ve başlangıç negatif kelime listesi',
                        'İlk duyarlı arama reklamı seti',
                        'Biten hesabın kısa video anlatımı',
                    ],
                },
                {
                    name: 'Aylık yönetim',
                    price: 5500,
                    currency: 'TRY',
                    unit: 'month',
                    summary: 'Yayındaki hesabın haftalık bakımı ve iki dakikada okunan bir rapor.',
                    items: [
                        'Haftalık arama terimleri incelemesi ve negatif kelimeler',
                        'Teklif ve günlük bütçe ayarları',
                        'Reklam metni denemeleri ve varlık bakımı',
                        'Site değişikliklerinden sonra dönüşüm takibi kontrolü',
                        'Sade rakamlarla haftalık rapor',
                    ],
                },
                {
                    name: 'Büyüme',
                    price: 12500,
                    currency: 'TRY',
                    unit: 'month',
                    summary: 'Tek kampanyayı aşmış hesaplar için çok kampanya ve yeniden pazarlama.',
                    items: [
                        'Aylık yönetimdeki her şey',
                        'Birden çok kampanya; uygunsa Performance Max veya alışveriş dahil',
                        'Yeniden pazarlama kitleleri ve kampanyaları',
                        'Dönüşüm verisine dayalı iniş sayfası geri bildirimi',
                        'CRM bağlıysa adayların satışla eşleştirilmesi',
                    ],
                },
            ],
            note:
                'Fiyatlar TL’dir ve reklam bütçesi hariçtir: reklam bütçesini sahibi olduğun reklam hesabından, kendi ödeme yöntemini kullanarak doğrudan Google’a ödersin. Reklam harcamandan yüzde almam. Kapsam iş başlamadan yazılı netleşir.',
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
                h2: 'Google Ads yönetim ücreti nasıl hesaplanır',
                paragraphs: [
                    'Yönetim ücreti genelde iki biçimde alınır: sabit aylık ücret ya da reklam harcamasının yüzdesi. Yüzdede bütçen büyüdükçe ücret de büyür; sonuçların büyüyüp büyümediği fark etmez. Sabit ücrette benim çıkarım boşa giden parayı kesmek, harcama düşse bile.',
                    'Ben sabit aylık ücretle çalışırım. Google Ads fiyatları ararken ya da teklif karşılaştırırken karışan üç tutar var; reklam bütçen onlardan biri ve bana değil Google’a gider.',
                ],
                table: {
                    caption: 'Teklifleri karşılaştırırken karışan üç tutar',
                    head: ['Tutar', 'Kime gider', 'Neye bakmalı'],
                    rows: [
                        ['Sabit aylık yönetim ücreti', 'Hesabı yöneten kişi', 'Kapsam: kaç kampanya, rapor ne sıklıkta, neler dahil değil.'],
                        ['Reklam harcamasının yüzdesi', 'Hesabı yöneten kişi', 'Boşa giden harcamayı kesmenin onun gelirini düşürüp düşürmediği, asgari ücret olup olmadığı.'],
                        ['Reklam bütçesi (tıklamalar)', 'Google', 'Reklam hesabının ve ödeme yönteminin senin olması, yöneticinin olmaması.'],
                    ],
                },
            },
            {
                h2: 'Google Ads hesabının para yaktığını gösteren 5 işaret',
                list: [
                    'Dönüşümler izlenmiyor ya da her sayfa görüntülemesi dönüşüm sayılıyor; hesap iyi tıklamayı kötüden ayıramıyor.',
                    'Arama terimleri raporunu kimse açmamış ve harcamanın büyük kısmı senin asla seçmeyeceğin kelimelere gidiyor.',
                    'Tek kampanyada her şey var: tüm ürünler ve tüm konumlar tek bütçede, en iyi aramalarla en kötüleri aynı parayı paylaşıyor.',
                    'Geniş eşleşmeli anahtar kelimeler, arkasında negatif kelime listesi olmadan otomatik tekliflerle çalışıyor.',
                    'Kimse sana bir adayın maliyetini söyleyemiyor, yalnızca tıklama başına maliyeti söylüyor.',
                ],
                paragraphs: ['Bunlardan ikisi ya da fazlası doğruysa hesap büyük olasılıkla ödememesi gereken tıklamalara para veriyor.'],
            },
            {
                h2: 'Google Ads’i kendim yönetebilir miyim',
                paragraphs: [
                    'Evet; küçük bütçe ve tek ürünle makul bir seçim olabilir. Google araçları veriyor ve temeller öğrenilebilir. İşletme sahipleri parayı haftalık işte kaybeder: arama terimlerini okumak, negatif kelime eklemek, site değişiminden sonra takibin hâlâ çalıştığını kontrol etmek. Bu iş sıkıcıdır ve israfın çoğu tam orada birikir.',
                    'Yönetici şu durumlarda anlamlı olmaya başlar: zamanın ücretten değerliyse, hesapta birkaç kampanyadan fazlası varsa ya da dönüşümleri henüz ölçemiyorsan. Emin değilsen ne sattığını ve ne harcadığını yaz; sürekli yönetimin sana değip değmeyeceğini açıkça söylerim.',
                ],
            },
            {
                h2: 'İlk 30 günde ne olur',
                list: [
                    '1. hafta: erişim, takip denetimi ve hedefler. Önemli dönüşümler tanımlanır ve test edilir.',
                    '2. hafta: yapı, anahtar kelimeler, negatifler ve reklamlar kurulur; deneme dönüşümü kaydedilince kampanyalar yayına girer.',
                    '3. hafta: ilk gerçek arama terimleri raporu. Negatifler eklenir, ilk teklif ve bütçe düzeltmeleri yapılır.',
                    '4. hafta: ilk haftalar karşılaştırılır. Neyin işe yaradığını, neyin durdurulacağını ve bütçenin artıp azalmayacağını söylerim.',
                ],
                paragraphs: [
                    'Google’ın öğrenmesi için zaman ve dönüşüm gerekir; ilk haftalar temiz veri toplamakla geçer. 30. günde sonuç sözü vermek yerine bunu açıkça söylerim.',
                ],
            },
        ],
        faq: {
            h2: 'Google Ads yönetimi hakkında sorular',
            items: [
                {
                    q: 'Google Ads yönetimi ne kadar tutar?',
                    a: 'Kurulum tek seferlik 2.500 TL, aylık yönetim ayda 5.500 TL, çok kampanyalı büyüme paketi ayda 12.500 TL. Ücret sabittir, reklam harcamanın yüzdesi değildir. Reklam bütçesi bu tutarların dışındadır.',
                },
                {
                    q: 'Reklam bütçesi fiyata dahil mi?',
                    a: 'Hayır. Reklam bütçesi her zaman ücretimin üstüne eklenir ve sahibi olduğun reklam hesabından kendi ödeme yöntemini kullanarak doğrudan Google’a ödenir. Kartını ben tutmam, harcamandan pay almam.',
                },
                {
                    q: 'Sonuç garantisi veriyor musun?',
                    a: 'Hayır; garanti verenlere de temkinli yaklaş. Gösterebildiğim şey kendi rakamım: o ay yaklaşık 131.000 TL reklam bütçesiyle, kendi ürünlerimden birinde Eylül ROAS’ı 2,28. Seninkini de her hafta aynı sadelikte raporlarım.',
                },
                {
                    q: 'Google reklam ajansı mısın, uzman mı?',
                    a: 'Ajans değilim. Güven Yazılım İstanbul’daki kendi şirketim ve hesabında çalışan kişiyle konuştuğun kişi aynı. Aramızda hesap yöneticisi ya da aracı yok.',
                },
                {
                    q: 'Dönüşümleri nasıl takip ediyorsun?',
                    a: 'Google etiketi, GA4 ve gelişmiş dönüşümlerle. Form gönderimleri, aramalar ve WhatsApp düğmesi tıklamaları sayılır; yayından önce deneme dönüşümünü kontrol ederim. CRM bağlıysa hangi adayın satışa döndüğünü de görebilirim.',
                },
                {
                    q: 'Reklamlar ne zaman çalışmaya başlar?',
                    a: 'Kampanyalar ilk bir iki hafta içinde yayına girebilir, ama Google’ın öğrenmesi için dönüşüm gerekir. Hesabı ilk haftaya değil, ilk tam aya bakarak değerlendir.',
                },
                {
                    q: 'Hesap kimin, istediğim zaman bırakabilir miyim?',
                    a: 'Reklam hesabı, verisi ve kampanyaları ilk günden senin; ben verdiğin erişimle içinde çalışırım. Kapsam ve koşullar, nasıl bırakılacağı dahil, iş başlamadan yazılı netleşir.',
                },
            ],
        },
        cta: {
            h2: 'Google Ads hesabını anlat',
            text: 'Ne sattığını, şu an ne harcadığını ve bir müşterinin sana ne kadar değer getirdiğini yaz. Dürüst bir görüş ve yazılı sabit ücretle dönerim.',
            whatsappText: 'Merhaba, eguven.dev üzerinden ulaşıyorum. Google Ads yönetimi hakkında konuşmak istiyorum.',
        },
        keywords: {
            primary: ['google ads yönetimi', 'google ads uzmanı'],
            secondary: [
                'google ads danışmanlığı',
                'google ads ajansı',
                'google reklam ajansı',
                'google ads fiyatları',
                'google reklam verme fiyatları',
            ],
        },
    },
} satisfies Service;
