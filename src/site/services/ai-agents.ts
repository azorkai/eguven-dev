import type { Service } from "../types";

export default {
    id: "ai-agents",
    related: ["ai-assistant", "crm", "web"],
    en: {
        slug: "ai-agent-mcp-server-development",
        name: "AI agent and MCP server development",
        serviceType: "AI agent development",
        title: "AI agent development and custom MCP servers",
        description:
            "Custom AI agents that write to your CRM, send email and fill Google Sheets, plus MCP servers for your product. Fixed price from $400, built by one developer.",
        h1: "AI agent development: custom agents and MCP servers that do real work",
        answer:
            "I build custom AI agents that do real work in your CRM, email and spreadsheets, and MCP servers that let Claude, Cursor or ChatGPT operate your product. Fixed price from $400, built by one developer, source code and accounts handed over.",
        intro: [
            "An AI agent is a language model that can use tools. It reads a request, decides which tool to call (add a CRM record, send an email, read a Google Sheet, hit your API), checks what came back and keeps going until the job is done. A chatbot only talks; an agent acts, which is why its permissions and limits matter as much as its prompt.",
            "I am Emirhan Güven, a developer in Istanbul. I run Pinlyx, Combup and Klakix, and each of them ships an agent or an MCP server, so I build these for clients the way I build them for myself.",
        ],
        cardLead:
            "Agents that update your CRM, send email and fill sheets, and MCP servers so Claude or Cursor can run your product.",
        forWho: {
            h2: "Who a custom AI agent is for",
            fits: [
                "You repeat a job that crosses two or three tools, for example a lead arrives, a CRM record is created, a follow-up email goes out and a row lands in a sheet.",
                "You run a product or an API and want customers or your own team to operate it from Claude, Cursor or ChatGPT.",
                "You can describe the job in a few sentences and name the person who checks the result.",
                "You are fine paying for the model (Anthropic or OpenAI) from your own account, and want the source code and accounts in your hands at the end.",
            ],
            notFit: [
                "You need an agent to act alone on decisions with legal or financial weight, such as paying invoices or giving medical advice, with no human review.",
                "You want a model trained from scratch or fine-tuned. This is application work on top of existing models.",
                "You expect a guaranteed accuracy percentage. Agents are reliable inside a tight scope and I test that scope, but I do not promise a number.",
            ],
        },
        included: {
            h2: "What is included in AI agent development",
            items: [
                {
                    name: "Job definition",
                    text: "The exact task, its inputs, the tools it needs, what counts as done and what the agent must never do, written down before building.",
                },
                {
                    name: "Tool integrations",
                    text: "Up to three tools in the Standard package: your CRM, email, Google Sheets or your own API. Each tool gets a few narrow, documented actions instead of open access.",
                },
                {
                    name: "Agent logic and prompts",
                    text: "Instructions and fallbacks for when a tool fails or a request is unclear. The agent asks or stops instead of guessing.",
                },
                {
                    name: "Permissions and limits",
                    text: "Read-only tools separated from tools that write, a confirmation step before anything irreversible, and caps on how much the agent can do per run.",
                },
                {
                    name: "Logs you can read",
                    text: "Every tool call and result is recorded, so you can see what the agent did and fix a wrong behavior at its cause.",
                },
                {
                    name: "MCP server for your product (Premium)",
                    text: "Your product's actions exposed as MCP tools with sign-in, scoped permissions and documentation, tested against Claude or Cursor.",
                },
                {
                    name: "Deployment and handover",
                    text: "The agent running on your server or mine, the source code, the accounts and a short video walkthrough.",
                },
            ],
        },
        process: {
            h2: "How an AI agent project runs",
            steps: [
                {
                    title: "You describe the job",
                    text: "On WhatsApp or through the form: what happens today, which tools are involved. If an agent is the wrong answer, I say so.",
                },
                {
                    title: "I send a written scope and a fixed price",
                    text: "Tools, allowed actions, limits, delivery date and total, in writing, before any work starts.",
                },
                {
                    title: "I build it and show it working",
                    text: "You see the agent handle real example requests early, with the log open, while changes are still cheap.",
                },
                {
                    title: "Handover",
                    text: "Source code, deployment, accounts, test cases and a video walkthrough. Support afterwards only if you want it.",
                },
            ],
        },
        pricing: {
            h2: "AI agent development cost and packages",
            intro:
                "Both packages are one fixed price for a written scope. The cost of running the model is separate and goes to your own account.",
            packages: [
                {
                    name: "Standard",
                    price: 400,
                    currency: "USD",
                    unit: "once",
                    delivery: "7 days",
                    summary: "One agent with up to three tool integrations.",
                    items: [
                        "Agent for one clearly defined job",
                        "Up to 3 integrations: CRM, email, Google Sheets or your own API",
                        "Permissions, limits and confirmation steps",
                        "Logs and test cases",
                        "Deployment, source code and a video walkthrough",
                    ],
                },
                {
                    name: "Premium",
                    price: 900,
                    currency: "USD",
                    unit: "once",
                    delivery: "14 days",
                    summary: "A custom MCP server for your product, an agent on top of it and deployment.",
                    items: [
                        "Custom MCP server that exposes your product's actions as tools",
                        "Sign-in and scoped permissions for the server",
                        "An agent built on that server for one job",
                        "Deployment and documentation for your users",
                        "Source code, accounts and a video walkthrough",
                    ],
                },
            ],
            note:
                "Model usage is billed by Anthropic or OpenAI to your own account; I estimate it from your expected volume in the written scope. A simpler assistant that only answers questions from your documents starts at $150 and has its own page. Support after delivery is optional and never required.",
        },
        proof: {
            h2: "Agents and MCP servers I already ship",
            paragraphs: [
                "Pinlyx, my own multichannel AI CRM, has its own MCP server on npm under the MIT license. Claude, Cursor or ChatGPT can read and answer customer conversations, move deals and schedule posts, inside the permissions you grant. An official .NET SDK for the same API is MIT as well.",
                "Klakix, my AI video studio, has an MCP server (MIT, on npm and PyPI) that lets an AI client generate media, and an open source Blender add-on (GPL-3.0) that lets an AI agent control an open Blender scene.",
                "Combup, an AI stylist app live on the App Store and Google Play in 10 countries, runs on an assistant built with the Claude Agent SDK. It builds outfits from products that are in stock, with live prices, so its answers come from real data instead of the model's memory.",
            ],
            visual: "klakix",
        },
        extra: [
            {
                h2: "What an MCP server is and what it does",
                paragraphs: [
                    "MCP stands for Model Context Protocol, an open standard that Anthropic introduced so AI applications can connect to outside systems in one common way. An MCP server is a small program that lists a set of tools (for example search contacts, move a deal, generate a video) and runs them when an AI client asks.",
                    "Once your product has an MCP server, any compatible client such as Claude, Cursor or ChatGPT can use it without a separate integration for each. You decide what the tools are, what each one is allowed to touch and who can sign in. Your server stays in control of the actions.",
                ],
            },
            {
                h2: "MCP server or a plain API integration",
                paragraphs: [
                    "Both connect software to software. The difference is who is calling. An API integration is written by a developer for one known purpose. An MCP server describes tools in a way a language model can read, so the model chooses what to call at run time.",
                ],
                table: {
                    caption: "When each approach fits",
                    head: ["Situation", "Better fit", "Why"],
                    rows: [
                        [
                            "A fixed flow: form submitted, record created, email sent",
                            "Plain API integration",
                            "The steps never change, so no model is needed and it is cheaper and more predictable.",
                        ],
                        [
                            "Users ask for different things in their own words",
                            "AI agent with tools",
                            "A model interprets the request and chooses the steps, with limits you set.",
                        ],
                        [
                            "You want Claude, Cursor or ChatGPT users to operate your product",
                            "MCP server",
                            "One server works with every MCP client instead of one custom plugin per assistant.",
                        ],
                        [
                            "A single internal assistant used by your own team",
                            "Agent with direct tools",
                            "No need for a public standard when only one application calls the tools.",
                        ],
                    ],
                },
            },
            {
                h2: "Security and permissions for AI agents and MCP servers",
                paragraphs: [
                    "Giving a model access to real systems is safe only if the access is small and visible. These are the rules I build to.",
                ],
                list: [
                    "Sign-in uses OAuth or an API key that belongs to the user, never a shared master password, so access can be revoked in one place.",
                    "Permissions are scoped: a tool that reads contacts is a different permission from a tool that deletes them, and the default is read-only.",
                    "Actions that cannot be undone, such as sending a message or deleting a record, need an explicit confirmation or are left out.",
                    "Each tool validates its own input, so a hostile instruction hidden in a customer's message cannot push it outside its purpose.",
                    "Rate limits stop a looping agent from sending a hundred emails or burning your model budget.",
                ],
            },
        ],
        faq: {
            h2: "AI agent development questions",
            items: [
                {
                    q: "How much does AI agent development cost?",
                    a: "A custom agent with up to three tool integrations is $400, and a custom MCP server for your product with an agent and deployment is $900, both fixed prices for a written scope. Model usage is billed separately by Anthropic or OpenAI to your own account.",
                },
                {
                    q: "What is an MCP server in simple terms?",
                    a: "It is a small program that gives AI apps like Claude, Cursor or ChatGPT a menu of actions on your product, such as look up an order or move a deal. The AI app asks, your server checks permissions and does the action.",
                },
                {
                    q: "How long does it take?",
                    a: "Seven days for a single agent with up to three integrations, fourteen days when a custom MCP server is included. Unusual tools can add time, and I say so before you commit.",
                },
                {
                    q: "Do you use Claude or OpenAI, and who pays for the model?",
                    a: "Either, your choice, running on your own API key. You pay Anthropic or OpenAI directly for usage, and I estimate that cost from your volumes in the scope so nothing is a surprise.",
                },
                {
                    q: "Is it safe to give an AI agent access to my CRM or email?",
                    a: "It is safe when the access is narrow: only the actions the job needs, read separate from write, confirmation for anything irreversible and a log of every call.",
                },
                {
                    q: "Can you guarantee the agent will never make a mistake?",
                    a: "No, and nobody honest can. I limit the damage a mistake can do, test the agent on real example requests before handover and make it stop or ask when it is unsure. I do not guarantee a specific accuracy rate.",
                },
                {
                    q: "Is an AI agent worth it for a small business?",
                    a: "Yes when a repeated task crosses several tools and eats real hours each week. If a simple automation would do the same job, I tell you that instead of selling an agent.",
                },
                {
                    q: "How do I hire you as an AI agent developer?",
                    a: "Message me on WhatsApp or use the form with a few sentences about the job. I reply with questions, then a written scope and a fixed price, and nothing starts until you agree to it.",
                },
            ],
        },
        cta: {
            h2: "Tell me what the agent should do",
            text: "Describe the job and the tools involved in a few sentences. I will tell you whether an agent, an MCP server or a simpler automation fits, and send a written scope with a fixed price.",
            whatsappText:
                "Hi, I found you through eguven.dev. I would like an AI agent or MCP server built. The job is: ",
        },
        keywords: {
            primary: ["ai agent development", "mcp server development"],
            secondary: [
                "custom mcp server",
                "build mcp server",
                "ai agent developer",
                "custom ai agent",
                "ai agent development cost",
                "hire ai agent developer",
                "ai agent for small business",
            ],
        },
    },
    tr: {
        slug: "yapay-zeka-ajani-mcp-sunucusu",
        name: "Yapay zekâ ajanı ve MCP sunucusu geliştirme",
        serviceType: "Yapay zekâ ajanı geliştirme",
        title: "Yapay zekâ ajanı ve MCP sunucusu geliştirme",
        description:
            "CRM'e kayıt giren, e-posta gönderen, Google E-Tablolar'ı dolduran yapay zekâ ajanları ve ürünün için MCP sunucusu. Sabit fiyat, 4.000 TL'den.",
        h1: "Yapay zekâ ajanı geliştirme: iş gören özel ajanlar ve MCP sunucuları",
        answer:
            "CRM'ine kayıt giren, e-posta gönderen, Google E-Tablolar'ı dolduran özel yapay zekâ ajanları ve Claude, Cursor ya da ChatGPT'nin ürününü kullanabilmesi için MCP sunucuları kuruyorum. Sabit fiyat, 4.000 TL'den.",
        intro: [
            "Yapay zekâ ajanı, araç kullanabilen bir dil modelidir. İsteği okur, hangi aracı çağıracağına karar verir (CRM'e kayıt aç, e-posta gönder, Google E-Tablolar'dan satır oku, API'ne istek at), dönen sonucu kontrol eder ve iş bitene kadar sürdürür. Sohbet botu sadece konuşur, ajan iş yapar; bu yüzden ajanın yetkileri ve sınırları, yazılan komut kadar önemlidir.",
            "Ben Emirhan Güven, İstanbul'da geliştiriciyim. Pinlyx, Combup ve Klakix'i işletiyorum; üçünde de bir ajan ya da MCP sunucusu çalışıyor. Müşteriler için de her gün kendi ürünlerimde dayandığım yöntemlerle çalışıyorum. Konuştuğun kişi kodu yazan kişi.",
        ],
        cardLead:
            "CRM'e kayıt giren, e-posta gönderen, tabloyu dolduran ajanlar; Claude ya da Cursor ürününü yönetebilsin diye MCP sunucusu.",
        forWho: {
            h2: "Özel yapay zekâ ajanı kimin için",
            fits: [
                "İki üç aracı birbirine bağlayan tekrarlı bir işin var: bir müşteri adayı geliyor, CRM'e kayıt açılıyor, takip e-postası gidiyor, tabloya satır ekleniyor.",
                "Bir ürünün ya da API'n var ve müşterilerin ya da ekibin onu Claude, Cursor veya ChatGPT üzerinden kullanabilsin istiyorsun.",
                "İşi birkaç cümleyle anlatabiliyor ve sonucu kimin kontrol edeceğini söyleyebiliyorsun.",
                "Modelin ücretini (Anthropic ya da OpenAI) kendi hesabından ödemeye razısın ve sonunda kaynak kodun ve hesapların sende kalmasını istiyorsun.",
                "Küçük bir ekibin var ve iş, bir kişinin kontrol listesiyle yapabileceği kadar dar.",
            ],
            notFit: [
                "Ajanın faturaları ödemek ya da sağlık tavsiyesi vermek gibi hukuki ya da mali ağırlığı olan kararları, hiçbir insan kontrolü olmadan tek başına vermesini istiyorsun.",
                "Sıfırdan eğitilmiş ya da büyük bir özel veri setiyle ince ayar yapılmış bir model istiyorsun. Bu iş, hazır modeller üzerine uygulama geliştirmedir.",
                "Şirketteki her işi yapan tek bir asistan istiyorsun. Net bir işi olan dar bir ajan, genel amaçlı olandan çok daha iyi çalışır.",
                "Garanti edilmiş bir doğruluk yüzdesi bekliyorsun. Ajanlar dar bir kapsamda güvenilir çalışır, bu kapsamı test ederim, ama bir rakam vaat etmem.",
            ],
        },
        included: {
            h2: "Yapay zekâ ajanı geliştirmeye neler dahil",
            items: [
                {
                    name: "İşin tanımı",
                    text: "Yapılacak iş, girdileri, ihtiyaç duyduğu araçlar, işin ne zaman bitmiş sayılacağı ve ajanın asla yapmaması gerekenler; geliştirmeden önce yazılı olarak.",
                },
                {
                    name: "Araç entegrasyonları",
                    text: "Standart pakette en fazla üç araç: CRM'in, e-posta, Google E-Tablolar ya da kendi API'n. Her araca açık erişim yerine dar ve belgelenmiş birkaç eylem verilir.",
                },
                {
                    name: "Ajan mantığı ve yönergeler",
                    text: "Talimatlar, karar akışı ve bir araç hata verdiğinde ya da istek belirsiz olduğunda devreye giren yedek adımlar. Ajan tahmin yürütmek yerine sorar ya da durur.",
                },
                {
                    name: "Yetkiler ve sınırlar",
                    text: "Okuyan araçlar yazanlardan ayrılır, geri alınamayan işlerden önce onay adımı konur ve ajanın bir çalışmada ne kadar iş yapabileceği sınırlanır.",
                },
                {
                    name: "Okunabilir kayıtlar",
                    text: "Her araç çağrısı ve sonucu kaydedilir; ajanın ne yaptığını ve nedenini görebilir, yanlış davranışı kaynağında düzeltebilirsin.",
                },
                {
                    name: "Test senaryoları",
                    text: "Teslimden önce ve her değişiklikten sonra çalıştırılan gerçek örnek istekler; bir davranışı düzeltirken başka birini bozmamak için.",
                },
                {
                    name: "Ürünün için MCP sunucusu (Premium)",
                    text: "Ürününün eylemleri MCP araçları olarak açılır; oturum açma, kapsamlı yetkiler ve belgeler dahildir, Claude ya da Cursor ile test edilir.",
                },
                {
                    name: "Kurulum ve teslim",
                    text: "Senin ya da benim sunucumda çalışan ajan, kaynak kod, hesaplar ve kısa bir video anlatım. Aylık destek isteğe bağlı.",
                },
            ],
        },
        process: {
            h2: "Yapay zekâ ajanı projesi nasıl ilerliyor",
            steps: [
                {
                    title: "Sen işi anlatırsın",
                    text: "WhatsApp'tan ya da formdan: bugün işin nasıl yürüdüğü, hangi araçların olduğu, sonucu kimin kontrol ettiği. Ajan yanlış çözümse bunu söylerim ve daha basitini öneririm.",
                },
                {
                    title: "Ben yazılı kapsam ve sabit fiyat gönderirim",
                    text: "Araçlar, ajanın yapabileceği eylemler, sınırlar, teslim tarihi ve toplam tutar; iş başlamadan, yazılı olarak.",
                },
                {
                    title: "Ben yaparım, çalışırken gösteririm",
                    text: "Ajanın gerçek örnek istekleri nasıl işlediğini kayıtlar açıkken erken görürsün; değişiklik ucuzken kapsamı birlikte ayarlarız.",
                },
                {
                    title: "Teslim",
                    text: "Kaynak kod, kurulum, hesaplar, test senaryoları ve video anlatım. Sonrasında destek yalnızca istersen.",
                },
            ],
        },
        pricing: {
            h2: "Yapay zekâ ajanı geliştirme ücreti ve paketler",
            intro:
                "İki paket de yazılı bir kapsam için tek sabit fiyattır. Modelin çalışma maliyeti ayrıdır ve kendi hesabından ödenir.",
            packages: [
                {
                    name: "Standart",
                    price: 4000,
                    currency: "TRY",
                    unit: "once",
                    delivery: "7 gün",
                    summary: "En fazla üç araç entegrasyonu olan tek bir ajan.",
                    items: [
                        "Net tanımlı tek bir iş için ajan",
                        "En fazla 3 entegrasyon: CRM, e-posta, Google E-Tablolar ya da kendi API'n",
                        "Yetkiler, sınırlar ve onay adımları",
                        "Kayıtlar ve bir dizi test senaryosu",
                        "Kurulum, kaynak kod ve video anlatım",
                    ],
                },
                {
                    name: "Premium",
                    price: 9000,
                    currency: "TRY",
                    unit: "once",
                    delivery: "14 gün",
                    summary: "Ürünün için özel MCP sunucusu, üzerine kurulu bir ajan ve kurulum.",
                    items: [
                        "Ürününün eylemlerini araç olarak açan özel MCP sunucusu",
                        "Sunucu için oturum açma ve kapsamlı yetkiler",
                        "Bu sunucu üzerinde tek bir iş için çalışan ajan",
                        "Kurulum ve kullanıcıların için belgeler",
                        "Kaynak kod, hesaplar ve video anlatım",
                    ],
                },
            ],
            note:
                "Model kullanım ücreti Anthropic ya da OpenAI tarafından kendi hesabına kesilir ve dolar bazlıdır; beklenen hacminden tahmin edip yazılı kapsama koyarım. Yalnızca belgelerinden soru cevaplayan daha basit bir asistan 1.500 TL'den başlar ve ayrı bir sayfada anlatılıyor. Teslim sonrası destek isteğe bağlıdır, zorunlu değildir.",
        },
        proof: {
            h2: "Hâlihazırda yayında olan ajanlar ve MCP sunucuları",
            paragraphs: [
                "Kendi çok kanallı yapay zekâ CRM'im Pinlyx'in npm'de MIT lisanslı kendi MCP sunucusu var. Claude, Cursor ya da ChatGPT, verdiğin yetkiler dahilinde müşteri konuşmalarını okuyup yanıtlayabiliyor, fırsatları taşıyabiliyor, gönderi planlayabiliyor. Aynı API için resmi .NET SDK de MIT.",
                "Yapay zekâ video stüdyom Klakix'in bir MCP sunucusu (MIT, npm ve PyPI'da) yapay zekâ istemcilerinin medya üretmesini sağlıyor; açık kaynak Blender eklentisi (GPL-3.0) ise bir yapay zekâ ajanının açık bir Blender sahnesini yönetmesine izin veriyor.",
                "App Store ve Google Play'de 10 ülkede yayında olan yapay zekâ stil uygulaması Combup, Claude Agent SDK ile kurulmuş bir asistanla çalışıyor. Kombinleri stokta olan ürünlerden canlı fiyatlarla kuruyor; yani cevaplar modelin hafızasından değil gerçek veriden geliyor.",
                "Daha öncesinde, 2018-2024 arasında serbest full stack geliştirici olarak 10+ müşteri için özel CRM ve otomasyon araçları ile API entegrasyonları geliştirdim; ajanın etrafındaki altyapı tanıdık bir iş.",
            ],
            visual: "klakix",
        },
        extra: [
            {
                h2: "MCP server (MCP sunucusu) nedir, ne işe yarar",
                paragraphs: [
                    "MCP, Model Context Protocol'ün kısaltması; Anthropic'in, yapay zekâ uygulamalarının dış sistemlere tek ortak yöntemle bağlanması için duyurduğu açık bir standart. MCP sunucusu ise bir dizi aracı listeleyen (örneğin kişileri ara, fırsatı taşı, video üret) ve bir yapay zekâ istemcisi istediğinde bunları çalıştıran küçük bir program.",
                    "Ürününün bir MCP sunucusu olduğunda Claude, Cursor ya da ChatGPT gibi uyumlu her istemci, her biri için ayrı entegrasyon yazmadan onu kullanabilir. Araçların neler olduğuna, her birinin neye dokunabileceğine ve kimin oturum açabileceğine sen karar verirsin. Konuşmayı yapay zekâ istemcisi sağlar, eylemlerin kontrolü sunucunda kalır.",
                    "MCP sunucusu projeleri çoğunlukla üç amaçtan birine çıkar: müşterilerin ürünü bir yapay zekâ asistanından kullanabilsin, şirket içi bir ajan sistemlere güvenli erişsin ya da bir geliştirici aracı yapay zekâ istemcilerinde bulunabilsin. Üçü de sınırları belli, küçük projelerdir.",
                ],
            },
            {
                h2: "MCP sunucusu mu, düz API entegrasyonu mu",
                paragraphs: [
                    "İkisi de yazılımı yazılıma bağlar. Fark, çağıranın kim olduğunda: API entegrasyonunu bir geliştirici bilinen tek bir amaç için yazar. MCP sunucusu ise araçları bir dil modelinin okuyabileceği biçimde tarif eder, hangisinin çağrılacağını model çalışma anında seçer.",
                ],
                table: {
                    caption: "Hangi yaklaşım ne zaman uygun",
                    head: ["Durum", "Uygun olan", "Neden"],
                    rows: [
                        [
                            "Sabit akış: form gönderildi, kayıt açıldı, e-posta gitti",
                            "Düz API entegrasyonu",
                            "Adımlar hiç değişmiyor; model gerekmez, daha ucuz ve daha öngörülebilir.",
                        ],
                        [
                            "Kullanıcılar farklı şeyleri kendi sözleriyle istiyor",
                            "Araç kullanan yapay zekâ ajanı",
                            "Model isteği yorumlar ve adımları, senin koyduğun sınırlar içinde seçer.",
                        ],
                        [
                            "Claude, Cursor ya da ChatGPT kullanıcılarının ürününü kullanabilmesini istiyorsun",
                            "MCP sunucusu",
                            "Her asistan için ayrı eklenti yerine, bir sunucu tüm MCP istemcileriyle çalışır.",
                        ],
                        [
                            "Yalnızca kendi ekibinin kullandığı tek bir iç asistan",
                            "Doğrudan araç bağlı ajan",
                            "Araçları tek bir uygulama çağırıyorsa herkese açık standarda gerek yok.",
                        ],
                    ],
                },
            },
            {
                h2: "Yapay zekâ ajanlarında ve MCP sunucularında güvenlik ve yetki",
                paragraphs: [
                    "Bir modele gerçek sistemlere erişim vermek, ancak erişim küçük ve görünür olduğunda güvenlidir. Şu kurallara göre kuruyorum.",
                ],
                list: [
                    "Oturum açma, OAuth ya da kullanıcıya ait bir API anahtarıyla yapılır; ortak ana parola yok, erişim tek yerden iptal edilebilir.",
                    "Yetkiler kapsamlıdır: kişileri okuyan araç ile silen araç ayrı yetkilerdir ve varsayılan salt okunurdur.",
                    "Mesaj göndermek ya da kayıt silmek gibi geri alınamayan işler açık onay ister ya da hiç eklenmez.",
                    "Her araç kendi girdisini doğrular; bir müşteri mesajındaki kafa karıştırıcı ya da kötü niyetli bir talimat aracı amacı dışında bir şeye zorlayamaz.",
                    "Gizli anahtarlar sunucuda kalır, yönergeye konmaz; her çağrı kimin istediği ve ne olduğuyla kaydedilir.",
                    "İstek sınırları, döngüye giren bir ajanın yüzlerce e-posta göndermesini ya da model bütçeni tüketmesini engeller.",
                ],
            },
        ],
        faq: {
            h2: "Yapay zekâ ajanı geliştirme hakkında sorular",
            items: [
                {
                    q: "Yapay zekâ ajanı geliştirme ne kadar tutar?",
                    a: "En fazla üç araç entegrasyonu olan özel bir ajan 4.000 TL; ürünün için özel MCP sunucusu, üzerine kurulu ajan ve kurulum 9.000 TL. İkisi de yazılı kapsam için sabit fiyat. Model kullanım ücreti ayrıca, kendi hesabına Anthropic ya da OpenAI tarafından kesilir.",
                },
                {
                    q: "MCP server ne demek, basitçe nedir?",
                    a: "Claude, Cursor ya da ChatGPT gibi yapay zekâ uygulamalarına ürünün üzerinde yapabilecekleri eylemlerin bir menüsünü veren küçük bir program: sipariş sorgula, fırsatı taşı gibi. Yapay zekâ uygulaması ister, sunucun yetkiyi kontrol eder ve eylemi yapar. Bağlantıyı bir kez kurarsın, uyumlu her asistan kullanabilir.",
                },
                {
                    q: "Ne kadar sürer?",
                    a: "En fazla üç entegrasyonlu tek bir ajan için yedi gün, özel MCP sunucusu da varsa on dört gün. Süre yazılı kapsam netleştikten sonra başlar; alışılmadık araçları olan bir iş daha uzun sürebilir ve bunu başlamadan önce söylerim.",
                },
                {
                    q: "Claude mu OpenAI mı kullanıyorsun, modelin ücretini kim ödüyor?",
                    a: "İkisinden biri, sen seç; kendi API anahtarınla çalışır. Kullanım ücretini doğrudan Anthropic ya da OpenAI'a ödersin; beklenen hacminden tahmin edip kapsama yazarım, sürpriz olmaz.",
                },
                {
                    q: "Bir yapay zekâ ajanına CRM'imi ya da e-postamı açmak güvenli mi?",
                    a: "Erişim dar olduğunda güvenli. Ajana yalnızca işin gerektirdiği eylemleri veririm, okuma ile yazmayı ayırırım, geri alınamayan her iş için onay isterim ve her çağrıyı kaydederim; ne yaptığını tam olarak görebilirsin.",
                },
                {
                    q: "Ajanın hiç hata yapmayacağını garanti ediyor musun?",
                    a: "Hayır, dürüst biri edemez. Bir hatanın verebileceği zararı sınırlarım, teslimden önce ajanı gerçek örnek isteklerle test ederim ve emin değilse durmasını ya da sormasını sağlarım. Belirli bir doğruluk oranı garanti etmem.",
                },
                {
                    q: "Yapay zekâ ajansı mısınız?",
                    a: "Hayır, ajans değilim. Güven Yazılım, İstanbul'da tek kişilik bir şirket; işi konuştuğun kişi yapıyor. Bu da yapay zekâ ajansı arayanlar için, aracı ya da proje yöneticisi olmadan doğrudan geliştiriciyle çalışmak anlamına geliyor.",
                },
                {
                    q: "Küçük bir işletme için yapay zekâ otomasyonu değer mi?",
                    a: "Tekrarlı bir iş birkaç aracı kapsıyor ve haftada gerçek saatler yiyorsa değer: lead girmek, takip metni hazırlamak, tabloyu güncellemek gibi. Basit bir otomasyon ya da form aynı işi görüyorsa ajan satmak yerine bunu söylerim.",
                },
            ],
        },
        cta: {
            h2: "Ajanın ne yapmasını istiyorsun, anlat",
            text: "İşi ve dahil olan araçları birkaç cümleyle yaz. Ajanın, MCP sunucusunun ya da daha basit bir otomasyonun uyup uymadığını söyler, yazılı kapsam ve sabit fiyat gönderirim.",
            whatsappText:
                "Merhaba, eguven.dev üzerinden ulaşıyorum. Bir yapay zekâ ajanı ya da MCP sunucusu yaptırmak istiyorum. İş şu: ",
        },
        keywords: {
            primary: ["yapay zeka ajanı", "mcp server", "mcp sunucusu"],
            secondary: ["yapay zeka otomasyon", "yapay zeka entegrasyonu", "ai agent", "yapay zeka ajansı"],
        },
    },
} satisfies Service;
