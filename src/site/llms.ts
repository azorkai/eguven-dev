/* /llms.txt: a plain-text map of the site for language models, built from the
   same data as the pages so prices and links never drift. */
import { formatPrice, SERVICE_LIST } from './services';
import { urlFor } from './routes';
import type { Package } from './types';

const price = (k: Package) =>
    k.price === null ? 'quoted' : (k.from ? 'from ' : '') + formatPrice(k.price, k.currency) + (k.unit === 'month' ? ' a month' : '');

const STATIC = "## Proof\n\n- SEO: Google clicks per month for my own portfolio of sites (not client work), Google Search\n  Console: 932 in August 2026, 3,431 in September, 9,543 in October, 12,434 in November.\n- Ads: about 131,000 TL of ad budget managed in one month on one of my own products; the\n  September return on ad spend (ROAS) was 2.28.\n- Own products: Pinlyx, Combup and Klakix (below).\n\n## Who\n\n- Name: Emirhan Güven (Emirhan Guven), founder of Güven Yazılım\n- Role: Full Stack Developer, .NET and React\n- Location: Istanbul. Works remotely, in Turkish and English, with businesses in Türkiye and abroad.\n  Also open to full-time full stack and backend roles.\n- Editions: English https://eguven.dev/ and Turkish https://eguven.dev/tr\n- CV page: https://eguven.dev/cv (Turkish: https://eguven.dev/tr/cv)\n- Education: Istanbul Aydın University, associate degree in computer programming (2025)\n- Links: https://github.com/azorkai, https://www.linkedin.com/in/eguvendev/\n- Résumé (PDF): https://eguven.dev/emirhan-guven-cv.pdf\n\n## Work\n\n- Pinlyx (2025 to present), https://pinlyx.com. Own SaaS product with its first paying customers.\n  One inbox for WhatsApp, Instagram, Telegram, Messenger, X and email, with contacts, a deal\n  pipeline, automated follow-ups, website live chat and AI lead scoring on the Anthropic and\n  OpenAI APIs. ASP.NET Core (.NET 8), EF Core, PostgreSQL, Redis, SignalR, about 790 NUnit tests.\n  Next.js / React 19 panel, React Native, Electron and Chrome extension clients. Public REST API,\n  .NET SDK and an MCP server on npm. Docker, Traefik and GitHub Actions on a Linux server.\n  Cut a search over 1.79 million companies from 277 seconds to 15 ms by replacing a remote S3\n  parquet query with a DuckDB import into PostgreSQL.\n- Combup (2026 to present), https://combup.com. AI stylist app on the App Store and Google Play\n  in 10 countries, 500+ installs on Android. Python (FastAPI) and PostgreSQL crawling hundreds of\n  fashion stores, an assistant on the Claude Agent SDK, virtual try-on, price history and alerts,\n  React Native (Expo).\n- Klakix (2026 to present), https://klakix.com. AI video studio in the browser: text or photo to\n  video with several video models in one account. MCP server (MIT, npm and PyPI) and a Blender\n  add-on (GPL-3.0), both open source.\n- Freelance full stack developer (2018 to 2024). Custom CRM and automation tools, API\n  integrations and databases for 10+ clients.\n- Earlier: web development intern at Elmas İnşaat (2021 to 2022); game development instructor,\n  C# and OOP, at Kozmos Yazılım Anadolu Lisesi (2021).\n\n## Open source\n\n- https://github.com/azorkai/glint: native Twitch desktop client (Rust)\n- https://github.com/azorkai/hush: native Signal desktop client (Rust)\n- https://github.com/azorkai/modstead: mod manager for Microsoft Flight Simulator (Tauri, Rust)\n- https://github.com/Pinlyx/pinlyx-mcp: MCP server for the Pinlyx API (TypeScript, MIT)\n- https://github.com/Pinlyx/pinlyx-dotnet: .NET SDK for the Pinlyx API (MIT)\n- https://github.com/azorkai/huawei-matebook-m1080-linux-audio: Linux kernel audio patches (GPL-2.0)\n- https://github.com/Pinlyx/turkey-business-digital-data: open dataset, 1.79M businesses (CC BY 4.0)\n\n## Stack\n\nBackend: C#, .NET 8, ASP.NET Core, EF Core, SignalR, Node.js, Python (FastAPI), PHP.\nFrontend: TypeScript, React 19, Next.js, Tailwind CSS, React Native (Expo), Electron.\nData: PostgreSQL, Redis, MySQL, DuckDB. Infra: Docker, Traefik, GitHub Actions, Linux (Hetzner).\nAI: Anthropic API, Claude Agent SDK, OpenAI API, MCP servers. Testing: NUnit, pytest, Vitest, Playwright.\n";

export function llmsTxt(): string {
    const out: string[] = [
        '# Güven Yazılım',
        '',
        '> Güven Yazılım is a one-person studio in Istanbul, Türkiye, run by Emirhan Güven (full stack',
        '> developer, C# / .NET and React since 2018). AI agents and MCP servers, AI chatbots for WhatsApp and',
        '> websites, CRM setup and sales automation, SEO, Google Ads and Meta ads management, social media and',
        '> X growth, and web software and MVPs for small businesses. Fixed scope, fixed price, no ranking or',
        '> ROAS guarantees. Contact: contact@eguven.dev or WhatsApp https://wa.me/447464228402',
        '',
        'Services list: ' + urlFor({ kind: 'services', lang: 'en' }) + ' (Turkish: ' + urlFor({ kind: 'services', lang: 'tr' }) + ')',
        '',
        '## Services',
        '',
    ];
    for (const s of SERVICE_LIST) {
        const en = s.en;
        out.push('### ' + en.name);
        out.push('');
        out.push(en.answer);
        out.push('');
        out.push('- Page: ' + urlFor({ kind: 'service', lang: 'en', id: s.id }) + ' (Turkish: ' + urlFor({ kind: 'service', lang: 'tr', id: s.id }) + ')');
        out.push('- Packages (USD): ' + en.pricing.packages.map((k) => k.name + ' ' + price(k)).join('; '));
        out.push('- Packages in Türkiye (TRY): ' + s.tr.pricing.packages.map((k) => k.name + ' ' + price(k)).join('; '));
        out.push('');
    }
    out.push(STATIC.trimEnd(), '');
    return out.join('\n');
}
