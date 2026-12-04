/* The shape of a service page. Each service lives in its own file under
   src/site/services/, with an English and a Turkish edition written separately
   (not translated line by line). The server renders these into the first HTML,
   so everything here is what Google and AI crawlers read. */

export type Lang = 'en' | 'tr';

export type ServiceId = 'ai-agents' | 'ai-assistant' | 'crm' | 'seo' | 'google-ads' | 'meta-ads' | 'social' | 'web';

export type Package = {
    /* "Basic", "Monthly management", "Temel", "Kurulum" ... */
    name: string;
    /* Plain number in `currency`. null = quoted after a conversation (no invented prices). */
    price: number | null;
    currency: 'USD' | 'TRY';
    unit: 'once' | 'month';
    /* true = "from" price: the written scope decides the final fixed price. */
    from?: boolean;
    /* "5 days", "5 gün", "30 days". Optional. */
    delivery?: string;
    /* One line: what this package is. */
    summary: string;
    /* What is included, short items. */
    items: string[];
};

/* A free-form section for depth that only this service needs: a definition, a
   comparison table, a checklist. Keep it useful; no padding. */
export type Block = {
    h2: string;
    paragraphs?: string[];
    list?: string[];
    table?: { caption?: string; head: string[]; rows: string[][] };
};

export type ProofVisual = 'seo-clicks' | 'pinlyx' | 'klakix' | 'combup';

export type ServicePage = {
    /* URL segment in this language: /services/<slug> or /tr/hizmetler/<slug>. Fixed by the registry. */
    slug: string;
    /* Short name for cards, breadcrumbs and links: "CRM setup and sales automation". */
    name: string;
    /* schema.org serviceType, plain: "AI agent development". */
    serviceType: string;
    /* <title> without the brand (the brand is appended when it fits). At most 60 characters. */
    title: string;
    /* Meta description, 120-160 characters. */
    description: string;
    /* The one H1. */
    h1: string;
    /* First paragraph. A self-contained, quotable answer of 1-2 sentences (max ~300 characters):
       what the service is, for whom, from what price. AI search engines lift this verbatim. */
    answer: string;
    /* 1-2 more short paragraphs under the answer. */
    intro: string[];
    /* One sentence for the service cards on the home page and the services list. */
    cardLead: string;
    forWho: { h2: string; fits: string[]; notFit: string[] };
    included: { h2: string; items: { name: string; text: string }[] };
    process: { h2: string; steps: { title: string; text: string }[] };
    pricing: { h2: string; intro?: string; packages: Package[]; note: string };
    proof: { h2: string; paragraphs: string[]; visual?: ProofVisual };
    extra: Block[];
    faq: { h2: string; items: { q: string; a: string }[] };
    cta: { h2: string; text: string; whatsappText: string };
    /* Documented targets from docs/seo-arastirma.md. Not rendered. */
    keywords: { primary: string[]; secondary: string[] };
};

export type Service = { id: ServiceId; related: ServiceId[]; en: ServicePage; tr: ServicePage };
