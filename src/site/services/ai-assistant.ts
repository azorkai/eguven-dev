import type { Service } from "../types";

export default {
    id: "ai-assistant",
    related: ["ai-agents", "crm", "meta-ads"],
    en: {
        slug: "whatsapp-ai-chatbot",
        name: "WhatsApp and website AI assistant",
        serviceType: "AI chatbot and business automation",
        title: "WhatsApp AI chatbot and website AI assistant",
        description:
            "A WhatsApp AI chatbot and website assistant that answers from your own documents, hands over to a person when unsure and writes to your CRM. From $150.",
        h1: "WhatsApp AI chatbot and website assistant for your business",
        answer:
            "I build AI assistants for WhatsApp and your website that answer from your own documents, hand over to a person when unsure, collect requests and write them to your CRM. From $150 for web chat or Telegram, $400 with WhatsApp.",
        intro: [
            "Most customer questions repeat: prices, opening hours, delivery, how a booking works. An AI assistant reads your documents or your site and answers those in the customer's own wording, at any hour, then passes the conversation to you when it is not sure or when the customer asks for a person.",
            "It can also do the follow-up work around the chat: take a booking or request, write the contact into your CRM, add a row to Google Sheets and send a reminder message. I am Emirhan Güven, and I build this on the same patterns as Pinlyx and Combup, my own products.",
        ],
        cardLead:
            "An assistant that answers from your documents on WhatsApp or your website, collects requests and hands over to you when unsure.",
        forWho: {
            h2: "Who a WhatsApp AI chatbot is for",
            fits: [
                "You answer the same customer questions on WhatsApp or your website every day and it takes real time.",
                "You have written material (price list, FAQ, product pages, policies) the assistant can answer from.",
                "You want requests, bookings or leads recorded in a CRM or a sheet instead of living in a chat thread.",
                "You are happy for a person to take over the conversation when the assistant is unsure.",
            ],
            notFit: [
                "You have no written material and expect the assistant to invent policies. It answers only from what you give it.",
                "You want to send bulk promotional messages to a purchased contact list. WhatsApp's rules do not allow it and I do not build it.",
                "You need it live tomorrow on a number that is not yet approved for the WhatsApp Business Platform. Approval takes its own time.",
            ],
        },
        included: {
            h2: "What is included in the assistant setup",
            items: [
                {
                    name: "Answers from your content",
                    text: "Your documents or website are indexed so the assistant answers from them instead of guessing.",
                },
                {
                    name: "Human handover",
                    text: "When it is unsure or the customer asks for a person, the assistant passes the conversation to you with the context.",
                },
                {
                    name: "Request and booking capture",
                    text: "The assistant asks for the details you need (name, phone, date, what they want) and records them in a structured way.",
                },
                {
                    name: "Integrations (Standard)",
                    text: "Up to three: your CRM, email or Google Sheets. A request becomes a contact, a row or an email without anyone copying it.",
                },
                {
                    name: "Follow-up messages",
                    text: "Reminders and follow-ups sent automatically when a customer goes quiet, within each channel's rules.",
                },
                {
                    name: "Conversation log",
                    text: "Every conversation is stored, so you can read what customers asked and fix gaps in your content.",
                },
                {
                    name: "Channel setup",
                    text: "Web chat or Telegram in Basic. WhatsApp in Standard, including help setting up the WhatsApp Business account and number.",
                },
                {
                    name: "Handover to you",
                    text: "Source code, accounts, a video walkthrough and a short guide to updating the content it answers from.",
                },
            ],
        },
        process: {
            h2: "How an AI assistant project runs",
            steps: [
                {
                    title: "You send the material and the questions",
                    text: "Your documents or site address, plus the ten questions customers ask most, and the channel you want.",
                },
                {
                    title: "I send a written scope and a fixed price",
                    text: "Channel, content sources, integrations and when it hands over to a person, in writing before work starts.",
                },
                {
                    title: "I build it and you test it",
                    text: "You get a working assistant early and try to break it with real questions. We fix what it gets wrong.",
                },
                {
                    title: "Launch and handover",
                    text: "It goes live on your channel. You receive the code, the accounts and a walkthrough.",
                },
            ],
        },
        pricing: {
            h2: "WhatsApp AI chatbot cost and packages",
            intro:
                "Both packages are one fixed price for a written scope. WhatsApp is in Standard because it needs an approved WhatsApp Business account and number.",
            packages: [
                {
                    name: "Basic",
                    price: 150,
                    currency: "USD",
                    unit: "once",
                    delivery: "5 days",
                    summary: "An assistant that answers from your documents or website, on one channel.",
                    items: [
                        "Answers from your documents or website",
                        "One channel: web chat or Telegram",
                        "Handover to a person when unsure",
                        "Conversation log",
                        "Source code and a video walkthrough",
                    ],
                },
                {
                    name: "Standard",
                    price: 400,
                    currency: "USD",
                    unit: "once",
                    delivery: "7 days",
                    summary: "Everything in Basic, plus the WhatsApp channel and up to three integrations.",
                    items: [
                        "WhatsApp channel, with help setting up the WhatsApp Business account and number",
                        "Up to 3 integrations: CRM, email, Google Sheets",
                        "Request and booking capture into those tools",
                        "Automatic follow-up messages",
                        "Source code and a video walkthrough",
                    ],
                },
            ],
            note:
                "Meta's WhatsApp message fees and the language model's API fees are not included. Meta bills you directly, and the model (Claude or OpenAI) runs on your own API key, so both go through your own accounts. I estimate both from your expected volume in the written scope.",
        },
        proof: {
            h2: "Assistants I already run",
            paragraphs: [
                "Pinlyx, my own AI CRM with its first paying customers, puts WhatsApp, Instagram, Telegram, Messenger, X, email and live chat in one inbox. It runs AI agents on the customer's own model key and sends automatic follow-ups, so the conversation handling and CRM writing I build for you is already in daily use.",
                "Combup, an AI stylist app on the App Store and Google Play in 10 countries, uses an assistant built with the Claude Agent SDK. It answers from live product data and prices instead of its own memory, which is the same principle that keeps a business assistant accurate.",
            ],
            visual: "pinlyx",
        },
        extra: [
            {
                h2: "Rule-based WhatsApp chatbot vs AI assistant",
                paragraphs: [
                    "A rule-based bot follows a menu: press 1 for prices, press 2 for hours. An AI assistant reads the customer's sentence and answers from your content.",
                ],
                table: {
                    caption: "Rule-based bot and AI assistant compared",
                    head: ["", "Rule-based bot", "AI assistant"],
                    rows: [
                        ["How it understands", "Fixed buttons and keywords", "Reads free text in the customer's own words"],
                        ["Unexpected questions", "Breaks or repeats the menu", "Answers if it is in your content, otherwise hands over"],
                        ["Setup", "Every path drawn by hand", "Load your documents, set rules and limits"],
                        ["Wrong answers", "Cannot invent, but dead-ends often", "Can be wrong, so it is limited to your content with a handover"],
                        ["Best for", "A handful of fixed choices, like booking slots", "Varied questions about products, policies and services"],
                    ],
                },
            },
            {
                h2: "What a WhatsApp AI assistant needs: the WhatsApp Business Platform",
                paragraphs: [
                    "An AI assistant cannot read a normal WhatsApp or WhatsApp Business app number. It connects through the WhatsApp Business Platform (the API), which Meta controls and prices.",
                ],
                list: [
                    "A Meta business account, which Meta may ask you to verify with company details.",
                    "A phone number that is not already registered in a regular WhatsApp app, or one you are willing to move to the platform.",
                    "An approved display name for the number.",
                    "Message templates approved by Meta for any message you start yourself, such as a reminder after the customer has been silent for a day.",
                    "Meta bills per message by category and country, and replies inside the window after a customer writes are priced differently from templates you start. Check Meta's current rate card; I go through it with you.",
                ],
            },
            {
                h2: "How the assistant is kept from giving wrong answers",
                paragraphs: [
                    "A language model can state something false with confidence. For a business that is a real risk, so the design is built around limiting it.",
                ],
                list: [
                    "It answers only from your documents and site. If the answer is not there, it says it does not know instead of improvising.",
                    "When it is unsure, or the customer is upset or asks for a person, it hands over to you with the conversation attached.",
                    "It is told what it must never do, such as quote a price that is not in your price list or promise a delivery date.",
                    "Every conversation is logged, so you read what was asked, spot a wrong answer and fix the source content.",
                    "Before launch you test it with real questions, including trick ones.",
                ],
            },
            {
                h2: "No-code tools such as n8n or custom code for small business automation",
                paragraphs: [
                    "Tools like n8n and Zapier are good for linear flows: a form arrives, a row is added, an email is sent. They are quick to start and cheap to run, and I use them when they fit.",
                    "Custom code earns its cost when the logic is more than a straight line, when you need control over the data and the limits, or when the flow must stay reliable as volume grows. For a customer-facing assistant, the answering and handover logic is usually where it pays off.",
                ],
            },
        ],
        faq: {
            h2: "WhatsApp AI chatbot questions",
            items: [
                {
                    q: "How much does a WhatsApp AI chatbot cost?",
                    a: "A WhatsApp assistant is in the Standard package at $400 with up to three integrations, delivered in seven days. A simpler assistant on web chat or Telegram is $150. Meta's message fees and the model's API fees are billed to your own accounts and are not included.",
                },
                {
                    q: "What is the difference between a WhatsApp chatbot and a WhatsApp AI assistant?",
                    a: "A chatbot usually follows buttons and keywords. An AI assistant understands free text and answers from your documents, then hands over to a person when it is unsure. The AI version copes with varied questions, but it needs rules and a handover so it does not give wrong answers.",
                },
                {
                    q: "Will the AI assistant give wrong answers?",
                    a: "It can, which is why I limit it. It answers only from your own documents, says it does not know when the answer is missing, hands over when unsure and logs every conversation so you can correct the source. I do not promise it will never be wrong.",
                },
                {
                    q: "Do I need the WhatsApp Business API?",
                    a: "Yes, for an assistant on WhatsApp you need the WhatsApp Business Platform, which means a Meta business account and an approved number. I help you set it up as part of the Standard package. A plain WhatsApp Business app number cannot be connected.",
                },
                {
                    q: "Who pays Meta's WhatsApp message fees?",
                    a: "You do, directly to Meta, because the account is yours. Fees depend on the country and the message category, and I estimate them with you from your expected volume before you commit.",
                },
                {
                    q: "Can it work on my website instead of WhatsApp?",
                    a: "Yes. The Basic package puts the assistant on a web chat widget on your site, or on Telegram, from $150. The content, the handover and the logs work the same way as on WhatsApp.",
                },
                {
                    q: "Is an AI chatbot worth it for a small business?",
                    a: "It is when you answer the same questions daily and the answers are already written down. If you get a few messages a week, a saved reply or a simple form costs less and I will say so.",
                },
            ],
        },
        cta: {
            h2: "Tell me which questions you answer every day",
            text: "Send a few examples of what customers ask and where they ask it. I will tell you whether an assistant fits, which package you need and send a written scope with a fixed price.",
            whatsappText:
                "Hi, I found you through eguven.dev. I would like an AI assistant for my business. Customers usually ask: ",
        },
        keywords: {
            primary: ["whatsapp ai chatbot", "ai chatbot for website"],
            secondary: [
                "whatsapp ai assistant",
                "whatsapp chatbot for business",
                "custom ai chatbot",
                "ai chatbot for small business",
                "chatbot for small business",
                "ai automation for small business",
            ],
        },
    },
    tr: {
        slug: "whatsapp-yapay-zeka-asistani",
        name: "WhatsApp ve web sitesi yapay zekâ asistanı",
        serviceType: "Yapay zekâ chatbot ve iş otomasyonu",
        title: "WhatsApp yapay zekâ asistanı ve chatbot kurulumu",
        description:
            "Belgelerinden cevap veren, emin değilse sana devreden ve CRM'ine yazan WhatsApp yapay zekâ asistanı ve web sitesi chatbotu. 1.500 TL'den.",
        h1: "WhatsApp yapay zekâ asistanı ve web sitesi chatbotu",
        answer:
            "İşletmen için belgelerinden cevap veren, emin değilse seni devreye alan, talepleri toplayıp CRM'ine yazan yapay zekâ asistanı kuruyorum. Web sohbeti ya da Telegram için 1.500 TL, WhatsApp dahil 4.000 TL.",
        intro: [
            "Müşteri sorularının çoğu tekrar eder: fiyat, çalışma saatleri, teslimat, randevu nasıl alınır. Yapay zekâ asistanı belgelerini ya da siteni okur, bu soruları müşterinin kendi sözleriyle, her saatte cevaplar; emin olmadığında ya da müşteri bir insan istediğinde konuşmayı sana devreder.",
            "Sohbetin etrafındaki işi de yapabilir: randevu ya da talebi alır, kişiyi CRM'ine yazar, Google E-Tablolar'a satır ekler, hatırlatma mesajı gönderir. Bunu kendi ürünlerim Pinlyx ve Combup'ta kullandığım yöntemlerle kuruyorum.",
        ],
        cardLead:
            "WhatsApp ya da web sitende belgelerinden cevap veren, talepleri toplayan, emin değilse sana devreden asistan.",
        forWho: {
            h2: "WhatsApp yapay zekâ asistanı kimin için",
            fits: [
                "Her gün WhatsApp'ta ya da sitende aynı müşteri sorularını cevaplıyorsun ve bu ciddi vakit alıyor.",
                "Asistanın cevap verebileceği yazılı bir içeriğin var: fiyat listesi, sık sorulan sorular, ürün sayfaları, koşullar.",
                "Talepler, randevular ya da müşteri adayları bir sohbetin içinde kalmasın, CRM'e ya da tabloya kaydedilsin istiyorsun.",
                "Asistan emin olmadığında konuşmayı bir insanın devralmasına razısın.",
                "Küçük bir işletmen var ve çalışanlarını değiştirmek değil, tekrarlayan kısmı otomatikleştirmek istiyorsun.",
            ],
            notFit: [
                "Yazılı içeriğin yok ve asistanın politika uydurmasını bekliyorsun. Asistan yalnızca verdiğin içerikten cevap verir.",
                "Satın alınmış bir listeye toplu reklam mesajı atmak istiyorsun. WhatsApp kuralları buna izin vermiyor, ben de kurmuyorum.",
                "Asistanın bir insan olmadan fiyat pazarlığı yapmasını ya da bağlayıcı taahhüt vermesini istiyorsun.",
                "WhatsApp Business Platform için henüz onaylanmamış bir numarayla yarın yayına çıkmak istiyorsun. Onay kendi süresini alır.",
            ],
        },
        included: {
            h2: "Asistan kurulumuna neler dahil",
            items: [
                {
                    name: "İçeriğinden cevap",
                    text: "Belgelerin ya da siten asistanın okuyacağı hâle getirilir; asistan tahmin yürütmek yerine ilgili kısma dayanarak cevap verir.",
                },
                {
                    name: "İnsana devir",
                    text: "Emin olmadığında ya da müşteri bir insan istediğinde asistan bunu söyler ve konuşmayı bağlamıyla birlikte sana aktarır.",
                },
                {
                    name: "Talep ve randevu toplama",
                    text: "Asistan ihtiyacın olan bilgileri (ad, telefon, tarih, ne istediği) sorar ve düzenli biçimde kaydeder.",
                },
                {
                    name: "Entegrasyonlar (Standart)",
                    text: "En fazla üç tane: CRM'in, e-posta ya da Google E-Tablolar. Bir talep, kimse elle kopyalamadan kişiye, satıra ya da e-postaya dönüşür.",
                },
                {
                    name: "Takip mesajları",
                    text: "Müşteri sustuğunda otomatik giden hatırlatma ve takip mesajları; her kanalın kuralları dahilinde.",
                },
                {
                    name: "Konuşma kayıtları",
                    text: "Her konuşma saklanır; müşterilerin ne sorduğunu ve asistanın ne cevapladığını okuyup içerikteki eksikleri kapatabilirsin.",
                },
                {
                    name: "Kanal kurulumu",
                    text: "Temel pakette web sohbeti ya da Telegram. Standart pakette WhatsApp; WhatsApp Business hesabı ve numara kurulumunda yardım dahil.",
                },
                {
                    name: "Teslim",
                    text: "Kaynak kod, hesaplar, kısa bir video anlatım ve asistanın cevap verdiği içeriği nasıl güncelleyeceğini anlatan kısa bir rehber.",
                },
            ],
        },
        process: {
            h2: "Yapay zekâ asistanı projesi nasıl ilerliyor",
            steps: [
                {
                    title: "Sen içeriği ve soruları gönderirsin",
                    text: "Belgelerin ya da site adresin, bir de müşterilerin en çok sorduğu on soru. Hangi kanalda çalışmasını istediğini söyle.",
                },
                {
                    title: "Ben yazılı kapsam ve sabit fiyat gönderirim",
                    text: "Kanal, içerik kaynakları, entegrasyonlar ve insana devir kuralları; iş başlamadan, yazılı olarak.",
                },
                {
                    title: "Ben yaparım, sen denersin",
                    text: "Çalışan bir asistanı erken alırsın ve gerçek sorularla bozmaya çalışırsın. Yanlış cevapları içerikte ya da kurallarda düzeltiriz.",
                },
                {
                    title: "Yayına alma ve teslim",
                    text: "Asistan kanalında yayına girer. Kodu, hesapları ve video anlatımı alırsın. Aylık destek isteğe bağlı.",
                },
            ],
        },
        pricing: {
            h2: "WhatsApp yapay zekâ asistanı ücreti ve paketler",
            intro:
                "İki paket de yazılı bir kapsam için tek sabit fiyattır. WhatsApp, onaylı bir WhatsApp Business hesabı ve numara gerektirdiği için Standart pakette.",
            packages: [
                {
                    name: "Temel",
                    price: 1500,
                    currency: "TRY",
                    unit: "once",
                    delivery: "5 gün",
                    summary: "Belgelerinden ya da sitenden cevap veren, tek kanallı asistan.",
                    items: [
                        "Belgelerinden ya da sitenden cevap",
                        "Tek kanal: web sohbeti ya da Telegram",
                        "Emin değilse insana devir",
                        "Konuşma kayıtları",
                        "Kaynak kod ve video anlatım",
                    ],
                },
                {
                    name: "Standart",
                    price: 4000,
                    currency: "TRY",
                    unit: "once",
                    delivery: "7 gün",
                    summary: "Temel paketin her şeyi, ayrıca WhatsApp kanalı ve en fazla üç entegrasyon.",
                    items: [
                        "WhatsApp kanalı; WhatsApp Business hesabı ve numara kurulumunda yardım",
                        "En fazla 3 entegrasyon: CRM, e-posta, Google E-Tablolar",
                        "Talep ve randevuların bu araçlara otomatik kaydı",
                        "Otomatik takip mesajları",
                        "Kaynak kod ve video anlatım",
                    ],
                },
            ],
            note:
                "Meta'nın WhatsApp mesaj ücretleri ve dil modelinin API ücretleri pakete dahil değil. Meta sana doğrudan fatura eder; model (Claude ya da OpenAI) kendi API anahtarınla çalışır, yani ikisi de kendi hesaplarından ödenir. İkisini de beklenen hacminden tahmin edip yazılı kapsama koyarım.",
        },
        proof: {
            h2: "Hâlihazırda çalışan asistanlar",
            paragraphs: [
                "İlk ödeme yapan müşterileri olan kendi yapay zekâ CRM'im Pinlyx, WhatsApp, Instagram, Telegram, Messenger, X, e-posta ve canlı sohbeti tek gelen kutusunda topluyor. Müşterinin kendi model anahtarıyla çalışan yapay zekâ ajanları ve otomatik takip mesajları var; yani sana kuracağım konuşma yönetimi, devir ve CRM'e yazma, her gün kullanımda.",
                "App Store ve Google Play'de 10 ülkede yayında olan yapay zekâ stil uygulaması Combup, Claude Agent SDK ile kurulmuş bir asistan kullanıyor. Kendi hafızasından değil canlı ürün verisi ve fiyatlardan cevap veriyor; bir işletme asistanını doğru tutan ilke de bu.",
                "2018-2024 arasında 10+ müşteri için özel CRM ve otomasyon araçları geliştirdim; asistanı zaten kullandığın sistemlere bağlamak tanıdık bir iş.",
            ],
            visual: "pinlyx",
        },
        extra: [
            {
                h2: "Kural tabanlı WhatsApp chatbot ile yapay zekâ asistanı farkı",
                paragraphs: [
                    "Kural tabanlı bot bir menüyü izler: fiyat için 1, saatler için 2. Yapay zekâ asistanı ise müşterinin cümlesini okur ve içeriğinden cevap verir. İkisi de her yerde daha iyi değil; doğrusu sorularının ne kadar tahmin edilebilir olduğuna bağlı.",
                ],
                table: {
                    caption: "Kural tabanlı bot ve yapay zekâ asistanı karşılaştırması",
                    head: ["", "Kural tabanlı bot", "Yapay zekâ asistanı"],
                    rows: [
                        ["Nasıl anlar", "Sabit düğmeler ve anahtar kelimeler", "Müşterinin kendi cümlesini okur"],
                        ["Beklenmeyen soru", "Takılır ya da menüyü tekrarlar", "İçeriğinde varsa cevaplar, yoksa devreder"],
                        ["Kurulum", "Her yol elle çizilir", "Belgeler yüklenir, kurallar ve sınırlar konur"],
                        ["Yanlış cevap", "Uyduramaz ama sık çıkmaza girer", "Yanılabilir; bu yüzden içeriğe ve insana devre bağlanır"],
                        ["En uygun olduğu yer", "Randevu saati gibi birkaç sabit seçenek", "Ürün, koşul ve hizmet hakkında çeşitli sorular"],
                    ],
                },
            },
            {
                h2: "WhatsApp Business API ve WhatsApp yapay zekâ asistanı için gerekenler",
                paragraphs: [
                    "Yapay zekâ asistanı, normal WhatsApp ya da WhatsApp Business uygulamasındaki bir numaraya bağlanamaz. Meta'nın yönettiği ve fiyatladığı WhatsApp Business Platform (API) üzerinden bağlanır.",
                ],
                list: [
                    "Bir Meta işletme hesabı; Meta senden şirket bilgileriyle doğrulama isteyebilir.",
                    "Normal bir WhatsApp uygulamasına kayıtlı olmayan ya da platforma taşımaya razı olduğun bir telefon numarası.",
                    "Numara için onaylı bir görünen ad.",
                    "Kendin başlattığın mesajlar için Meta onaylı şablonlar; müşteri bir gün sustuktan sonra gönderilen hatırlatma gibi.",
                    "Meta mesaj başına, kategori ve ülkeye göre ücret alır; müşteri yazdıktan sonraki süre içindeki cevaplar ile senin başlattığın şablonlar farklı fiyatlanır. Meta'nın güncel fiyat listesine bak; beklenen hacmine göre birlikte hesaplarız.",
                ],
            },
            {
                h2: "Asistan yanlış cevap vermesin diye neler yapılır",
                paragraphs: [
                    "Dil modeli yanlış bir şeyi kendinden emin biçimde söyleyebilir. Bir işletme için bu gerçek bir risk; bu yüzden tasarım bu riski sınırlamak üzerine kurulur.",
                ],
                list: [
                    "Yalnızca belgelerinden ve sitenden cevap verir. Cevap orada yoksa uydurmak yerine bilmediğini söyler.",
                    "Emin olmadığında, müşteri sinirliyse ya da bir insan istiyorsa konuşmayı sana, konuşma ekli olarak devreder.",
                    "Ona asla yapmaması gerekenler söylenir: fiyat listende olmayan bir fiyat vermek ya da teslimat tarihi vaat etmek gibi.",
                    "Her konuşma kaydedilir; ne sorulduğunu okur, yanlış cevabı fark eder ve kaynak içeriği düzeltirsin.",
                    "Yayından önce gerçek sorularla, tuzak sorularla da test edilir ve kurallar ayarlanır.",
                ],
            },
            {
                h2: "n8n otomasyon mu, özel kod mu: küçük işletme için seçim",
                paragraphs: [
                    "n8n ve Zapier gibi araçlar doğrusal akışlar için iyidir: form geldi, satır eklendi, e-posta gitti. Başlamak hızlı, işletmesi ucuz. Uyduğunda onları kullanırım, uymadığında da söylerim.",
                    "Özel kod, konuşma mantığı düz bir çizgiden fazlası olduğunda, veri ve sınırlar üzerinde kontrol istediğinde ya da hacim büyürken akış güvenilir kalmak zorunda olduğunda karşılığını verir. Müşteriyle konuşan bir asistanda cevap verme ve devir mantığı çoğunlukla özel kodun değer kattığı yer; etrafındaki basit otomasyonlar ise yine hafif araçlarla yapılabilir.",
                ],
            },
        ],
        faq: {
            h2: "WhatsApp yapay zekâ asistanı hakkında sorular",
            items: [
                {
                    q: "WhatsApp yapay zekâ asistanı ne kadar tutar?",
                    a: "WhatsApp asistanı, en fazla üç entegrasyonla Standart pakette 4.000 TL ve yedi günde teslim. Web sohbeti ya da Telegram'da daha basit bir asistan 1.500 TL. Meta'nın mesaj ücretleri ve modelin API ücretleri kendi hesaplarından ödenir, pakete dahil değil.",
                },
                {
                    q: "WhatsApp chatbot ile WhatsApp yapay zekâ asistanı arasındaki fark ne?",
                    a: "Chatbot genellikle düğmeleri ve anahtar kelimeleri izler. Yapay zekâ asistanı serbest metni anlar, belgelerinden cevap verir ve emin değilse insana devreder. Yapay zekâlı sürüm çeşitli sorularla başa çıkar, ama yanlış cevap vermemesi için kurallara ve devre ihtiyaç duyar.",
                },
                {
                    q: "Yapay zekâ asistanı yanlış cevap verir mi?",
                    a: "Verebilir, bu yüzden sınırlıyorum. Yalnızca kendi belgelerinden cevap verir, cevap yoksa bilmediğini söyler, emin değilse devreder ve her konuşmayı kaydeder; kaynağı düzeltebilirsin. Hiç yanılmayacağını vaat etmem.",
                },
                {
                    q: "WhatsApp Business API gerekli mi?",
                    a: "Evet, WhatsApp üzerinde çalışacak bir asistan için WhatsApp Business Platform gerekir; bu da bir Meta işletme hesabı ve onaylı bir numara demek. Kurulumda Standart paket kapsamında yardım ederim. Normal bir WhatsApp Business uygulaması numarasına bağlanılamaz.",
                },
                {
                    q: "Meta'nın WhatsApp mesaj ücretlerini kim öder?",
                    a: "Sen, doğrudan Meta'ya; çünkü hesap senin. Ücretler ülkeye ve mesaj kategorisine göre değişir; karar vermeden önce beklenen hacminle birlikte tahmin ederim.",
                },
                {
                    q: "WhatsApp yerine sadece web sitemde çalışabilir mi?",
                    a: "Evet. Temel paket, asistanı sitedeki bir sohbet penceresine ya da Telegram'a 1.500 TL'den kurar. İçerik, devir ve kayıtlar WhatsApp'takiyle aynı çalışır.",
                },
                {
                    q: "Konuşmayı bir insan devralabilir mi?",
                    a: "Evet. Asistan emin olmadığında ya da müşteri bir insan istediğinde konuşmayı bağlamıyla birlikte sana aktarır, sen de aynı sohbetten cevap verirsin.",
                },
                {
                    q: "Küçük bir işletmenin chatbot kurması değer mi?",
                    a: "Her gün aynı soruları cevaplıyorsan ve cevaplar zaten yazılıysa değer. Haftada birkaç mesaj alıyorsan kayıtlı bir yanıt ya da basit bir form daha ucuz olur; bunu da söylerim.",
                },
            ],
        },
        cta: {
            h2: "Her gün hangi soruları cevapladığını anlat",
            text: "Müşterilerin ne sorduğuna ve nerede sorduğuna birkaç örnek gönder. Asistanın uyup uymadığını, hangi paketin gerektiğini söyler, yazılı kapsam ve sabit fiyat gönderirim.",
            whatsappText:
                "Merhaba, eguven.dev üzerinden ulaşıyorum. İşletmem için bir yapay zekâ asistanı istiyorum. Müşteriler genelde şunu soruyor: ",
        },
        keywords: {
            primary: ["whatsapp yapay zeka asistanı", "whatsapp chatbot"],
            secondary: [
                "whatsapp bot",
                "yapay zeka asistanı",
                "whatsapp otomatik mesaj",
                "yapay zeka chatbot",
                "whatsapp business api",
                "n8n otomasyon",
            ],
        },
    },
} satisfies Service;
