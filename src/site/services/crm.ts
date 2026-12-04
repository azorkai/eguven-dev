import type { Service } from '../types';

export default {
    id: 'crm',
    related: ['ai-assistant', 'google-ads', 'web'],
    en: {
        slug: 'crm-implementation-sales-automation',
        name: 'CRM setup and sales automation',
        serviceType: 'CRM implementation and sales automation',
        title: 'CRM implementation and sales automation',
        description:
            'CRM setup, pipeline, contact import and automated follow-ups by email, WhatsApp and Telegram, with lead scoring. Fixed price from $120 for small businesses.',
        h1: 'CRM implementation and sales automation for small business',
        answer:
            'CRM setup and sales automation for small businesses, from $120: pipeline, contact import, email, WhatsApp and Telegram follow-ups, lead scoring and reports, in the CRM you already use or in Pinlyx, which I built and run myself.',
        intro: [
            "Most small businesses do not lose leads because the product is bad. They lose them because the first answer comes two days late, the follow-up depends on someone remembering, and the conversation is split across WhatsApp, Instagram, email and a notebook. A CRM fixes that only when it is set up around how you actually sell, and when the repetitive part runs by itself.",
            "That is the job. I set up or clean up your CRM (HubSpot, for example, or whatever you already pay for), or run it in Pinlyx, the AI CRM I built. Then I add the automations that do the follow-up. I have built custom CRM and automation tools for 10+ clients since 2018, and I run a CRM of my own every day.",
        ],
        cardLead: 'A CRM that follows up for you, so leads stop getting lost.',
        forWho: {
            h2: 'CRM for small business: who this fits',
            fits: [
                'You get enquiries from several channels (website form, WhatsApp, Instagram, email) and nobody can say how many are still open.',
                'Your contacts live in spreadsheets, phones and old email threads, with duplicates and no owner.',
                'You already pay for a CRM such as HubSpot, but it is half empty, cluttered, or nobody trusts it.',
                'You sell something with a follow-up cycle: quotes, demos, consultations, repeat orders.',
                'You want the follow-up messages to go out on time without a person remembering each one.',
            ],
            notFit: [
                'You have a handful of customers and one person selling. A well-kept spreadsheet may be enough, and I will tell you so.',
                'You want a CRM product built from zero for thousands of users. That is software development, see the web software and MVP service.',
                'You expect automation to create demand. It makes sure the leads you already get are answered and followed up; it does not generate them.',
            ],
        },
        included: {
            h2: 'CRM implementation services: what is included',
            items: [
                {
                    name: 'Pipeline stages that match how you sell',
                    text: 'Stages with a clear rule for moving a deal forward (for example, quote sent, waiting for reply, won, lost with a reason). Fewer stages than you think you need, each one meaningful.',
                },
                {
                    name: 'Contact import and deduplication',
                    text: 'I bring in your spreadsheets, email contacts or an export from your old CRM, merge duplicates, fix names and phone formats, and tag where each contact came from.',
                },
                {
                    name: 'Follow-up automations by email, WhatsApp and Telegram',
                    text: 'Sales pipeline automation that sends the first reply, reminds you of stale deals and chases quotes, with a stop rule when the person answers. WhatsApp has its own limits: outside the 24-hour reply window only approved template messages can be sent, and I build around that.',
                },
                {
                    name: 'Lead scoring',
                    text: 'A simple, readable score from signals you can explain: which channel, which page, how fast they replied, budget or company size. Hot leads surface first instead of being buried in the inbox.',
                },
                {
                    name: 'Integrations with your site, payments and ads',
                    text: 'Website forms create contacts with their source, payment events move deals to won, and ad leads arrive with the campaign attached. Custom connections are built through the tools\' APIs.',
                },
                {
                    name: 'Reports you will read',
                    text: 'Leads by source, response time, deals by stage, win rate. A short set of numbers that answers where leads are lost, not a wall of dashboards.',
                },
            ],
        },
        process: {
            h2: 'How a CRM setup runs, step by step',
            steps: [
                {
                    title: 'You describe how you sell today',
                    text: 'Channels, who answers, where contacts live, what you pay for. On WhatsApp or through the form. If a CRM is not what you need, I say so.',
                },
                {
                    title: 'Written scope and a fixed price',
                    text: 'Which CRM, which stages, which automations and integrations, and the delivery time, in writing before anything starts.',
                },
                {
                    title: 'I build it and you test it on real leads',
                    text: 'You see the pipeline and each automation working with real contacts as soon as it is done, and we adjust the wording and rules while changes are cheap.',
                },
                {
                    title: 'Handover with a video walkthrough',
                    text: 'The CRM and the accounts are yours. You get a short video on how to use and change what I built. Monthly support afterwards only if you want it.',
                },
            ],
        },
        pricing: {
            h2: 'CRM setup pricing',
            intro: 'Three packages, each a fixed price for a written scope.',
            packages: [
                {
                    name: 'Basic',
                    price: 120,
                    currency: 'USD',
                    unit: 'once',
                    delivery: '4 days',
                    summary: 'A clean CRM with your contacts in it.',
                    items: ['CRM setup in your CRM or in Pinlyx', 'Pipeline stages built around your sales', 'Import of your contacts with duplicates merged'],
                },
                {
                    name: 'Standard',
                    price: 350,
                    currency: 'USD',
                    unit: 'once',
                    delivery: '7 days',
                    summary: 'Basic, plus the follow-up that runs by itself.',
                    items: ['Everything in Basic', 'Email, WhatsApp and Telegram follow-up automations', 'Lead scoring'],
                },
                {
                    name: 'Premium',
                    price: 800,
                    currency: 'USD',
                    unit: 'once',
                    delivery: '14 days',
                    summary: 'Standard, plus connections to your site, payments and ads.',
                    items: ['Everything in Standard', 'Custom integrations: site forms, payments, ads', 'Reports on sources, response time and win rate'],
                },
            ],
            note: 'The subscription of a CRM such as HubSpot, if you use one, is not included in these prices. The scope is fixed in writing before work starts.',
        },
        proof: {
            h2: 'Why you can trust me with your CRM',
            paragraphs: [
                'I built and run Pinlyx, an AI CRM with a shared inbox for WhatsApp, Instagram, Telegram, Messenger, X, email and live chat, a deal pipeline, automated follow-ups and AI lead scoring. It has paying customers, about 790 automated tests and its own MCP server, so Claude, Cursor or ChatGPT can read conversations and move deals within the permissions you give. I am my own most demanding user.',
                'Before that, from 2018 to 2024, I built custom CRM and automation tools, API integrations and databases for 10+ clients as a freelance full stack developer. When an off-the-shelf CRM does not fit, I know both sides: how to configure one properly and when to build the missing piece.',
            ],
            visual: 'pinlyx',
        },
        extra: [
            {
                h2: 'What is a CRM?',
                paragraphs: [
                    'A CRM (customer relationship management) system is software that keeps every contact, conversation and deal in one place, shows who owns each one and what should happen next, and records the history so nothing depends on memory.',
                    'In practice a CRM is a contact database, a pipeline of stages a deal moves through, a log of messages and calls, and tasks and reminders. The automation layer on top sends messages, creates tasks and updates stages when something happens. A CRM is not a mailing tool and it is not a customer support desk, although many include a little of both.',
                ],
            },
            {
                h2: 'Where leads get lost, and what fixes each leak',
                table: {
                    caption: 'Common places a small business loses customers and the setup that closes the gap',
                    head: ['Where the lead is lost', 'What it looks like', 'What closes the gap'],
                    rows: [
                        ['Slow first reply', 'A message arrives on Friday evening and is answered on Monday, after the person has asked a competitor.', 'An instant acknowledgement and an alert to the owner, with a task due the same day.'],
                        ['Forgotten follow-up', 'A quote goes out and nobody checks back after a week.', 'A rule that reminds you or messages the lead after a set number of days, and stops when they reply.'],
                        ['Scattered channels', 'The same person wrote on Instagram, then by email. You treat them as two strangers.', 'One contact record that holds every channel and the full history.'],
                        ['No owner', 'Three people saw the enquiry and each assumed another would answer.', 'Every contact and deal has one assigned owner, visible on the pipeline.'],
                        ['No priority', 'The serious buyer waits behind ten people who were only browsing.', 'Lead scoring that puts the most likely buyers at the top.'],
                    ],
                },
            },
            {
                h2: 'Off-the-shelf CRM or a custom CRM',
                paragraphs: [
                    'Start with an existing CRM almost every time. A custom one only pays off when your process is unusual enough that configuring a standard tool means constant workarounds.',
                ],
                table: {
                    caption: 'Off-the-shelf CRM compared with a custom-built CRM for a small business',
                    head: ['', 'Off-the-shelf (HubSpot, Pinlyx or similar)', 'Custom-built'],
                    rows: [
                        ['Time to start', 'Days', 'Weeks to months'],
                        ['Upfront cost', 'Low: setup plus the subscription', 'High: you pay for the whole product'],
                        ['Running cost', 'Monthly subscription, often per user', 'Hosting and maintenance, which someone has to own'],
                        ['Fit for an unusual process', 'Good enough for most, with limits', 'Exact fit'],
                        ['Updates and security', 'Handled by the vendor', 'Your responsibility'],
                        ['Best when', 'You sell in a fairly standard way and want to start soon', 'Your workflow is the product or no tool can model it'],
                    ],
                },
            },
        ],
        faq: {
            h2: 'CRM setup questions',
            items: [
                {
                    q: 'What is a CRM?',
                    a: 'A CRM is software that keeps every contact, conversation and deal in one place, with an owner and a next step for each, so no lead depends on someone remembering. Automation on top handles repetitive follow-up.',
                },
                {
                    q: 'How much does CRM implementation cost?',
                    a: 'My CRM setup packages are $120 (Basic), $350 (Standard) and $800 (Premium), each a fixed price for a written scope. A CRM subscription such as HubSpot, if you use one, is paid separately to the vendor.',
                },
                {
                    q: 'How long does CRM setup take?',
                    a: 'Basic takes about 4 days, Standard about 7 days and Premium about 14 days, counted from when I have your contacts and access. Delays usually come from missing access or an unclear process, not from the build.',
                },
                {
                    q: 'Which CRM should a small business use?',
                    a: 'The one your team will actually open every day. If you already pay for one, I usually clean up and configure it instead of switching. If you have none, I compare two or three options against your channels and budget, and Pinlyx is one candidate when WhatsApp and Instagram messages matter most.',
                },
                {
                    q: 'Can you do a HubSpot setup?',
                    a: 'Yes. I set up pipelines, properties, imports and automations in HubSpot or in whichever CRM you already use. Where something cannot be automated inside that tool, I say so before you pay, and suggest a workaround or another tool.',
                },
                {
                    q: 'Do I need a CRM consultant, or can I set it up myself?',
                    a: 'You can set up a basic CRM yourself if you sell simply and have the time. A consultant pays off when contacts are messy, several channels feed in, or you want automations that work correctly the first time. The same person who advises also builds it here, so nothing gets lost in a handover.',
                },
                {
                    q: 'Do you guarantee more sales?',
                    a: 'No. A CRM and good follow-up make sure the leads you already get are answered quickly and not forgotten, and the reports show where you lose them. Whether that turns into more sales depends on your product, price and market.',
                },
            ],
        },
        cta: {
            h2: 'Tell me how you sell today',
            text: 'Describe your channels and where leads go cold, on WhatsApp or through the form. You get a written scope and a fixed price before any work starts.',
            whatsappText: 'Hi, I found you through eguven.dev. I would like to talk about CRM setup and sales automation.',
        },
        keywords: {
            primary: ['crm implementation services', 'crm automation'],
            secondary: [
                'crm consultant',
                'sales automation',
                'crm implementation',
                'crm setup',
                'crm for small business',
                'lead scoring',
                'hubspot setup',
                'sales pipeline automation',
            ],
        },
    },
    tr: {
        slug: 'crm-kurulumu-satis-otomasyonu',
        name: 'CRM kurulumu ve satış otomasyonu',
        serviceType: 'CRM kurulumu ve satış otomasyonu',
        title: 'CRM kurulumu ve satış otomasyonu',
        description:
            'CRM kurulumu, satış hattı, müşteri aktarımı ve e-posta, WhatsApp, Telegram ile otomatik takip, aday puanlama. Küçük işletmeler için 1.500 TL’den sabit fiyat.',
        h1: 'CRM kurulumu ve satış otomasyonu: küçük işletmeler için',
        answer:
            'Küçük işletmeler için CRM kurulumu ve satış otomasyonu, 1.500 TL’den: satış hattı, müşteri aktarımı, e-posta, WhatsApp ve Telegram takip mesajları, aday puanlama ve raporlar; kullandığın CRM’de ya da kendi kurup işlettiğim Pinlyx’te.',
        intro: [
            'Küçük işletmeler müşteri adaylarını genelde ürün kötü diye kaybetmez. İlk cevap iki gün geç gider, takip birinin hatırlamasına kalır, konuşmalar WhatsApp, Instagram, e-posta ve bir defter arasına dağılır. CRM bunu ancak senin gerçekte nasıl sattığına göre kurulursa çözer; tekrar eden kısmı da kendisi yapmalı.',
            'İş tam olarak bu. Kullandığın CRM’i kurarım ya da düzenlerim (örneğin HubSpot ya da zaten ödediğin başka bir program), istersen kendi geliştirdiğim yapay zekâ CRM’i Pinlyx’te çalıştırırım. Sonra takibi yapan otomasyonları eklerim. 2018’den beri 10+ müşteri için özel CRM ve otomasyon araçları yazdım, bugün de kendi CRM’imi her gün kullanıyorum.',
        ],
        cardLead: 'Takibi kendisi yapan bir CRM; müşteri adayları kaybolmaz.',
        forWho: {
            h2: 'Küçük işletme için CRM programı: kime uygun',
            fits: [
                'Birkaç kanaldan (site formu, WhatsApp, Instagram, e-posta) talep geliyor ama kaçının hâlâ açık olduğunu kimse söyleyemiyor.',
                'Müşteri bilgilerin Excel dosyalarında, telefon rehberinde ve eski e-posta zincirlerinde; tekrar eden kayıtlar var, sahibi belli değil.',
                'HubSpot gibi bir CRM’e zaten ödüyorsun ama yarı boş, dağınık ya da kimse güvenmiyor.',
                'Takip gerektiren bir satışın var: teklif, demo, görüşme, tekrar sipariş.',
                'Takip mesajlarının, kimsenin tek tek hatırlamasına gerek kalmadan zamanında gitmesini istiyorsun.',
            ],
            notFit: [
                'Birkaç müşterin var ve satışı tek kişi yapıyor. İyi tutulmuş bir Excel yetebilir, bunu sana söylerim.',
                'Binlerce kullanıcı için sıfırdan bir CRM ürünü istiyorsun. Bu yazılım geliştirme; web yazılım ve MVP hizmetine bak.',
                'Otomasyonun talep yaratmasını bekliyorsun. Otomasyon zaten gelen adaylara cevap verilmesini ve takip edilmesini sağlar, aday getirmez.',
            ],
        },
        included: {
            h2: 'CRM kurulumu kapsamında neler var',
            items: [
                {
                    name: 'Senin satışına uyan satış hattı aşamaları',
                    text: 'Bir fırsatı ilerletmenin net kuralı olan aşamalar (örneğin teklif gitti, cevap bekleniyor, kazanıldı, sebebiyle kaybedildi). Düşündüğünden az aşama, her biri anlamlı.',
                },
                {
                    name: 'Müşteri aktarımı ve tekilleştirme',
                    text: 'Excel dosyalarını, e-posta kişilerini ya da eski CRM’inin dışa aktarımını getiririm; tekrar eden kayıtları birleştiririm, isim ve telefon biçimlerini düzeltirim, her kişinin nereden geldiğini etiketlerim.',
                },
                {
                    name: 'E-posta, WhatsApp ve Telegram ile takip otomasyonu',
                    text: 'İlk cevabı gönderen, bekleyen fırsatları hatırlatan ve teklifleri takip eden bir satış otomasyonu; kişi cevap yazınca durur. WhatsApp’ın kendi sınırları var: 24 saatlik yanıt penceresinin dışında yalnızca onaylı şablon mesajlar gönderilebilir, kurguyu buna göre yaparım.',
                },
                {
                    name: 'Aday puanlama',
                    text: 'Açıklayabileceğin sinyallerden basit, okunur bir puan: hangi kanal, hangi sayfa, ne kadar hızlı cevap verdi, bütçe ya da firma büyüklüğü. Sıcak adaylar gelen kutusunda kaybolmaz, en üstte durur.',
                },
                {
                    name: 'Site, ödeme ve reklam entegrasyonu',
                    text: 'Site formları kişiyi kaynağıyla birlikte oluşturur, ödeme olayları fırsatı kazanıldıya taşır, reklamdan gelen aday kampanya bilgisiyle düşer. Özel bağlantılar ilgili araçların API’leriyle kurulur.',
                },
                {
                    name: 'Gerçekten okuyacağın raporlar',
                    text: 'Kaynağa göre aday sayısı, yanıt süresi, aşamalara göre fırsatlar, kazanma oranı. Adayların nerede kaybolduğunu gösteren kısa bir rakam seti; panel kalabalığı değil.',
                },
            ],
        },
        process: {
            h2: 'CRM kurulumu nasıl ilerler',
            steps: [
                {
                    title: 'Bugün nasıl sattığını anlatırsın',
                    text: "Kanallar, kim cevap veriyor, kişiler nerede duruyor, neye ödüyorsun. WhatsApp'tan ya da formdan. İhtiyacın CRM değilse bunu söylerim.",
                },
                {
                    title: 'Yazılı kapsam ve sabit fiyat',
                    text: 'Hangi CRM, hangi aşamalar, hangi otomasyon ve entegrasyonlar, teslim süresi; iş başlamadan yazılı olarak.',
                },
                {
                    title: 'Ben kurarım, sen gerçek adaylarla denersin',
                    text: 'Satış hattını ve her otomasyonu biter bitmez gerçek kişilerle çalışırken görürsün; mesaj metnini ve kuralları değişiklik ucuzken birlikte ayarlarız.',
                },
                {
                    title: 'Video anlatımla teslim',
                    text: 'CRM ve hesaplar sana ait. Kurduklarımı nasıl kullanıp değiştireceğini anlatan kısa bir video alırsın. İstersen sonrasında aylık destek, zorunlu değil.',
                },
            ],
        },
        pricing: {
            h2: 'CRM kurulum fiyatları',
            intro: 'Üç paket, her biri yazılı bir kapsam için sabit fiyat.',
            packages: [
                {
                    name: 'Temel',
                    price: 1500,
                    currency: 'TRY',
                    unit: 'once',
                    delivery: '4 gün',
                    summary: 'Müşterilerinin içinde olduğu temiz bir CRM.',
                    items: ['Kendi CRM’inde ya da Pinlyx’te CRM kurulumu', 'Satışına göre kurulan satış hattı aşamaları', 'Müşterilerinin aktarımı, tekrar eden kayıtlar birleştirilmiş'],
                },
                {
                    name: 'Standart',
                    price: 4000,
                    currency: 'TRY',
                    unit: 'once',
                    delivery: '7 gün',
                    summary: 'Temel paket, artı kendi kendine çalışan takip.',
                    items: ['Temel paketteki her şey', 'E-posta, WhatsApp ve Telegram takip otomasyonları', 'Aday puanlama'],
                },
                {
                    name: 'Premium',
                    price: 8000,
                    currency: 'TRY',
                    unit: 'once',
                    delivery: '14 gün',
                    summary: 'Standart paket, artı site, ödeme ve reklam bağlantıları.',
                    items: ['Standart paketteki her şey', 'Özel entegrasyonlar: site formları, ödemeler, reklamlar', 'Kaynak, yanıt süresi ve kazanma oranı raporları'],
                },
            ],
            note: 'HubSpot gibi bir CRM kullanıyorsan aboneliğin ücreti bu fiyatlara dahil değil. Kapsam iş başlamadan yazılı netleşir.',
        },
        proof: {
            h2: 'CRM işini bana neden emanet edebilirsin',
            paragraphs: [
                "Pinlyx'i ben kurdum ve işletiyorum: WhatsApp, Instagram, Telegram, Messenger, X, e-posta ve canlı sohbet için ortak gelen kutusu, satış hattı, otomatik takip mesajları ve yapay zekâ ile aday puanlama olan bir CRM. Ödeme yapan müşterileri var, yaklaşık 790 otomatik testi var, ayrıca kendi MCP sunucusu var: Claude, Cursor ya da ChatGPT verdiğin yetkiler dahilinde konuşmaları okuyup fırsatları taşıyabiliyor. En zor kullanıcım kendim.",
                "Daha önce, 2018 ile 2024 arasında, serbest full stack geliştirici olarak 10+ müşteri için özel CRM ve otomasyon araçları, API entegrasyonları ve veritabanları yazdım. Hazır CRM uymadığında iki tarafı da biliyorum: birini doğru nasıl yapılandıracağımı ve eksik parçayı ne zaman yazacağımı.",
            ],
            visual: 'pinlyx',
        },
        extra: [
            {
                h2: 'CRM nedir?',
                paragraphs: [
                    'CRM (müşteri ilişkileri yönetimi), her kişiyi, konuşmayı ve fırsatı tek yerde tutan, her birinin sahibini ve sıradaki adımı gösteren, geçmişi kaydeden yazılımdır; böylece hiçbir şey hafızaya kalmaz.',
                    "Pratikte bir CRM; müşteri veritabanı, bir fırsatın ilerlediği aşamalardan oluşan satış hattı, mesaj ve arama kayıtları, görevler ve hatırlatmalardan oluşur. Üstündeki otomasyon katmanı bir şey olduğunda mesaj gönderir, görev açar, aşamayı günceller. CRM bir toplu e-posta aracı ya da destek masası değildir, birçoğu ikisinden de biraz içerse de. Müşteri takip programı, CRM yazılımı ve CRM programı aynı şeyin farklı adlarıdır.",
                ],
            },
            {
                h2: 'Müşteri adayları nerede kaybolur, her açığı ne kapatır',
                table: {
                    caption: 'Küçük bir işletmenin müşteri kaybettiği yaygın yerler ve açığı kapatan kurulum',
                    head: ['Aday nerede kaybolur', 'Nasıl görünür', 'Açığı ne kapatır'],
                    rows: [
                        ['Geç gelen ilk cevap', 'Cuma akşamı gelen mesaj pazartesi cevaplanır; kişi o arada rakibe sormuştur.', 'Anında alındı mesajı ve sahibine uyarı; aynı gün için bir görev.'],
                        ['Unutulan takip', 'Teklif gider, bir hafta sonra kimse dönüp bakmaz.', 'Belirli gün sonra seni hatırlatan ya da adaya yazan, cevap gelince duran bir kural.'],
                        ['Dağınık kanallar', 'Aynı kişi önce Instagram’dan sonra e-postayla yazdı; iki ayrı yabancı gibi davranıyorsun.', 'Tüm kanalları ve geçmişi tutan tek bir kişi kaydı.'],
                        ['Sahipsizlik', 'Üç kişi talebi gördü, her biri diğerinin cevaplayacağını sandı.', 'Her kişi ve fırsatın tek bir atanmış sahibi var, satış hattında görünür.'],
                        ['Öncelik yok', 'Ciddi alıcı, sadece bakan on kişinin arkasında bekler.', 'En olası alıcıları en üste koyan aday puanlama.'],
                        ['Kayıp sebebi kaydedilmiyor', 'Sorunun fiyat mı, zamanlama mı, sessizlik mi olduğunu bilemezsin.', 'Fırsat kaybedildi diye işaretlenirken zorunlu sebep ve bunun raporu.'],
                    ],
                },
            },
            {
                h2: 'Hazır CRM mi, özel CRM mi',
                paragraphs: [
                    'Neredeyse her zaman hazır bir CRM ile başla. Özel CRM ancak sürecin, standart bir aracı yapılandırmanın sürekli geçici çözüm gerektireceği kadar alışılmadık olduğunda karşılığını verir.',
                ],
                table: {
                    caption: 'Küçük işletme için hazır CRM ile özel yazılmış CRM karşılaştırması',
                    head: ['', 'Hazır (HubSpot, Pinlyx vb.)', 'Özel yazılmış'],
                    rows: [
                        ['Başlama süresi', 'Günler', 'Haftalar, aylar'],
                        ['Başlangıç maliyeti', 'Düşük: kurulum artı abonelik', 'Yüksek: ürünün tamamını ödersin'],
                        ['İşletme maliyeti', 'Aylık abonelik, çoğu zaman kullanıcı başına', 'Sunucu ve bakım; birinin sahip çıkması gerekir'],
                        ['Alışılmadık sürece uyum', 'Çoğu iş için yeterli, sınırları var', 'Tam uyum'],
                        ['Güncelleme ve güvenlik', 'Sağlayıcı halleder', 'Senin sorumluluğun'],
                        ['Ne zaman uygun', 'Oldukça standart satış yapıyorsun ve kısa sürede başlamak istiyorsun', 'İş akışın ürünün kendisi ya da hiçbir araç onu modelleyemiyor'],
                    ],
                },
            },
        ],
        faq: {
            h2: 'CRM kurulumu hakkında sorular',
            items: [
                {
                    q: 'CRM nedir?',
                    a: 'CRM, her kişiyi, konuşmayı ve fırsatı tek yerde tutan, her biri için bir sahip ve sıradaki adım gösteren yazılımdır; böylece hiçbir aday birinin hatırlamasına kalmaz. Üstündeki otomasyon tekrar eden takibi yapar.',
                },
                {
                    q: 'CRM kurulumu ne kadar tutar?',
                    a: 'CRM kurulum paketlerim Temel 1.500 TL, Standart 4.000 TL ve Premium 8.000 TL; her biri yazılı bir kapsam için sabit fiyat. HubSpot gibi bir CRM aboneliği kullanıyorsan onun ücretini sağlayıcıya ayrıca ödersin.',
                },
                {
                    q: 'CRM kurulumu ne kadar sürer?',
                    a: 'Temel yaklaşık 4 gün, Standart yaklaşık 7 gün, Premium yaklaşık 14 gün; müşteri bilgilerin ve erişimin bende olduğu andan başlayarak. Gecikme çoğunlukla eksik erişimden ya da net olmayan süreçten gelir, kurulumun kendisinden değil.',
                },
                {
                    q: 'Küçük işletme hangi CRM programını kullanmalı?',
                    a: 'Ekibinin her gün gerçekten açacağı olanı. Zaten ödediğin biri varsa genelde değiştirmek yerine düzenleyip yapılandırırım. Hiç yoksa kanallarına ve bütçene göre iki üç seçeneği karşılaştırırım; WhatsApp ve Instagram mesajları en önemliyse Pinlyx adaylardan biri.',
                },
                {
                    q: 'WhatsApp CRM kurabilir misin?',
                    a: 'Evet, WhatsApp konuşmalarını CRM’deki kişiye bağlayıp takip mesajlarını otomatikleştiriyorum. WhatsApp kuralları gereği 24 saatlik yanıt penceresinin dışında yalnızca onaylı şablon mesajlar gider; kurguyu buna göre yaparım ve mesajları yalnızca sana yazmış ya da izin vermiş kişilere kurarım.',
                },
                {
                    q: 'CRM danışmanlığına ihtiyacım var mı, kendim kurabilir miyim?',
                    a: 'Basit satış yapıyorsan ve vaktin varsa temel bir CRM’i kendin kurabilirsin. Kişiler dağınıksa, birkaç kanaldan talep geliyorsa ya da otomasyonların ilk seferde doğru çalışmasını istiyorsan danışman karşılığını verir. Burada danışmanlık yapan kişi kurulumu da yapıyor, devirde bilgi kaybolmuyor.',
                },
                {
                    q: 'Satışları artıracağına garanti veriyor musun?',
                    a: 'Hayır. CRM ve düzgün takip, zaten gelen adaylara hızlı cevap verilmesini ve unutulmamasını sağlar, raporlar da nerede kaybettiğini gösterir. Bunun satışa dönüşmesi ürününe, fiyatına ve pazarına bağlı.',
                },
            ],
        },
        cta: {
            h2: 'Bugün nasıl sattığını anlat',
            text: "Kanallarını ve adayların nerede soğuduğunu WhatsApp'tan ya da formdan anlat. İş başlamadan yazılı kapsam ve sabit fiyat alırsın.",
            whatsappText: 'Merhaba, eguven.dev üzerinden ulaşıyorum. CRM kurulumu ve satış otomasyonu hakkında konuşmak istiyorum.',
        },
        keywords: {
            primary: ['crm kurulumu', 'crm programı'],
            secondary: ['crm yazılımı', 'müşteri takip programı', 'whatsapp crm', 'crm danışmanlığı', 'satış otomasyonu', 'crm nedir'],
        },
    },
} satisfies Service;
