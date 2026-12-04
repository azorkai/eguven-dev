import Halftone from '../Halftone';
import { LINKS } from '../content';
import { pathFor } from '../site/routes';
import { SERVICE_LIST, startingPackage } from '../site/services';
import { Contact, ExtLink, PriceText, Section, SeoChart, whatsappUrl, useCopy, useLang } from '../ui';

function Hero() {
    const t = useCopy();
    const lang = useLang();
    return (
        <header className="relative pt-16 sm:pt-24">
            <Halftone className="pointer-events-none absolute -right-44 -top-6 h-[340px] w-[520px] opacity-90 max-sm:-right-40 max-sm:h-[260px] max-sm:w-[380px] max-sm:opacity-50" />
            <div className="relative">
                <p className="label mb-6 flex items-center gap-2">
                    <span className="relative flex h-2 w-2">
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60 motion-reduce:hidden" />
                        <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
                    </span>
                    {t.hero.status}
                </p>
                <h1 className="max-w-[17ch] text-[36px] leading-[1.08] font-semibold tracking-[-0.035em] text-fg sm:max-w-[21ch] sm:text-[44px]">{t.hero.lead}</h1>
                <p className="mt-7 max-w-[56ch] text-muted">{t.hero.body}</p>
                <div className="mt-8 flex flex-wrap items-center gap-2">
                    <a href={whatsappUrl(t.hero.whatsappText)} target="_blank" rel="noopener noreferrer" className="btn btn-solid">{t.hero.whatsapp}</a>
                    <a href={pathFor({ kind: 'services', lang })} className="btn">{t.services.all}</a>
                </div>
            </div>
        </header>
    );
}

export function ServiceCards({ headingLevel = 3 }: { headingLevel?: 2 | 3 }) {
    const t = useCopy();
    const lang = useLang();
    const H = headingLevel === 2 ? 'h2' : 'h3';
    return (
        <div className="grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2">
            {SERVICE_LIST.map((s, i) => {
                const p = s[lang];
                const href = pathFor({ kind: 'service', lang, id: s.id });
                return (
                    <article key={s.id} className="group relative flex flex-col bg-bg p-5 transition-colors hover:bg-raise sm:p-6">
                        <span className="mono text-xs text-accent">0{i + 1}</span>
                        <H className="mt-3 text-lg font-semibold tracking-[-0.02em] text-fg">
                            <a href={href} className="after:absolute after:inset-0 after:content-['']">{p.name}</a>
                        </H>
                        <p className="mt-1.5 text-[15px] text-muted">{p.cardLead}</p>
                        <div className="mt-auto flex items-baseline justify-between gap-3 pt-6">
                            <p className="mono text-sm text-fg">
                                {startingPackage(s.id, lang) && <span className="text-faint">{t.services.from} </span>}
                                <PriceText pkg={startingPackage(s.id, lang)} />
                            </p>
                            <span className="mono text-xs text-faint transition-colors group-hover:text-accent">{t.services.more} →</span>
                        </div>
                    </article>
                );
            })}
        </div>
    );
}

function Services() {
    const t = useCopy();
    const lang = useLang();
    return (
        <Section id="services" label={t.services.label}>
            <ServiceCards />
            <p className="mt-4 text-sm text-faint">{t.services.note}</p>
            <a href={pathFor({ kind: 'services', lang })} className="link mono mt-3 inline-block text-sm">{t.services.all} →</a>
        </Section>
    );
}

function Proof() {
    const t = useCopy();
    const lang = useLang();
    const w = t.work;
    const p = w.pinlyx;
    const c = w.combup;
    const k = w.klakix;
    return (
        <Section id="work" label={w.label}>
            <article>
                <h3 className="text-xl font-semibold tracking-[-0.02em] text-fg sm:text-2xl">{w.seo.title}</h3>
                <p className="mt-3 mb-7 max-w-[60ch] text-muted">{w.seo.body}</p>
                <SeoChart />
                <a href={pathFor({ kind: 'service', lang, id: 'seo' })} className="link mono mt-4 inline-block text-sm">{t.ui.seePricing}: SEO →</a>
            </article>

            <article className="mt-14">
                <h3 className="text-xl font-semibold tracking-[-0.02em] text-fg sm:text-2xl">{w.ads.title}</h3>
                <p className="mt-3 max-w-[60ch] text-muted">{w.ads.body}</p>
            </article>

            <h3 className="mt-20 text-xl font-semibold tracking-[-0.02em] text-fg sm:text-2xl">{w.productsLabel}</h3>
            <p className="mt-2 text-muted">{w.productsBody}</p>

            <article className="mt-10">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <h4 className="text-2xl font-semibold tracking-[-0.02em] text-fg">Pinlyx</h4>
                    <span className="mono text-xs text-faint">{p.meta}</span>
                </div>
                <p className="mono mt-1 text-xs text-accent">{p.proves}</p>
                <p className="mt-3 text-muted">{p.desc}</p>

                <a href={LINKS.pinlyx} target="_blank" rel="noopener noreferrer" className="shot group mt-6 block">
                    <img src="/media/work/pinlyx-inbox-light.webp" width={1600} height={1000} alt="Pinlyx inbox: conversations from every channel in one list" className="only-light" loading="lazy" decoding="async" />
                    <img src="/media/work/pinlyx-inbox-dark.webp" width={1600} height={1000} alt="Pinlyx inbox: conversations from every channel in one list" className="only-dark" loading="lazy" decoding="async" />
                </a>

                <dl className="mt-6 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-3">
                    {p.stats.map(([a, b]) => (
                        <div key={a} className="bg-bg px-5 py-4">
                            <dt className="text-lg font-semibold tracking-[-0.02em] text-fg">{a}</dt>
                            <dd className="mt-0.5 text-sm text-muted">{b}</dd>
                        </div>
                    ))}
                </dl>

                <h5 className="label mt-8 mb-3">{p.notesTitle}</h5>
                <div className="divide-y divide-line rounded-xl border border-line">
                    {p.notes.map((n, i) => (
                        <details key={n.title} className="note group">
                            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-fg">
                                <span className="flex items-baseline gap-3">
                                    <span className="mono text-xs text-accent">0{i + 1}</span>
                                    <span className="font-medium">{n.title}</span>
                                </span>
                                <span className="plus" aria-hidden="true" />
                            </summary>
                            <p className="px-5 pb-5 pl-[3.25rem] text-[15px] text-muted">{n.body}</p>
                        </details>
                    ))}
                </div>

                <ExtLink href={LINKS.pinlyx} className="link mt-5 text-sm">{w.visit} pinlyx.com</ExtLink>
            </article>

            <article className="mt-16">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <h4 className="text-2xl font-semibold tracking-[-0.02em] text-fg">Combup</h4>
                    <span className="mono text-xs text-faint">{c.meta}</span>
                </div>
                <p className="mono mt-1 text-xs text-accent">{c.proves}</p>
                <p className="mt-3 text-muted">{c.desc}</p>
                <a href={LINKS.combup} target="_blank" rel="noopener noreferrer" className="phones mt-6 flex items-end justify-center gap-3 rounded-2xl border border-line px-4 pt-8 sm:gap-5">
                    {['f2-deneme', 'f1-sohbet', 'f3-urun'].map((f, i) => (
                        <img
                            key={f}
                            src={`/media/work/combup-${f}.webp`}
                            width={600}
                            height={1195}
                            loading="lazy"
                            decoding="async"
                            alt={['Combup: virtual try-on', 'Combup: AI stylist chat', 'Combup: product with price history'][i]}
                            className={`phone ${i === 1 ? 'w-[34%] sm:w-[30%]' : 'w-[28%] sm:w-[25%]'}`}
                        />
                    ))}
                </a>
                <ExtLink href={LINKS.combup} className="link mt-5 text-sm">{w.visit} combup.com</ExtLink>
            </article>

            <article className="mt-16">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <h4 className="text-2xl font-semibold tracking-[-0.02em] text-fg">Klakix</h4>
                    <span className="mono text-xs text-faint">{k.meta}</span>
                </div>
                <p className="mono mt-1 text-xs text-accent">{k.proves}</p>
                <p className="mt-3 text-muted">{k.desc}</p>
                <a href={LINKS.klakix} target="_blank" rel="noopener noreferrer" className="shot group mt-6 block">
                    <img src="/media/work/klakix-site.webp" width={1154} height={884} alt={k.alt} loading="lazy" decoding="async" />
                </a>
                <ExtLink href={LINKS.klakix} className="link mt-5 text-sm">{w.visit} klakix.com</ExtLink>
            </article>
        </Section>
    );
}

export function Process() {
    const t = useCopy();
    return (
        <ol className="grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2">
            {t.process.steps.map((s, i) => (
                <li key={s.title} className="bg-bg p-5 sm:p-6">
                    <span className="mono text-xs text-accent">0{i + 1}</span>
                    <h3 className="mt-3 font-semibold tracking-[-0.01em] text-fg">{s.title}</h3>
                    <p className="mt-1.5 text-[15px] text-muted">{s.text}</p>
                </li>
            ))}
        </ol>
    );
}

function Faq() {
    const t = useCopy();
    return (
        <Section id="faq" label={t.faq.label}>
            <div className="divide-y divide-line rounded-xl border border-line">
                {t.faq.items.map((f) => (
                    <details key={f.q} className="note group">
                        <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-fg">
                            <span className="font-medium">{f.q}</span>
                            <span className="plus" aria-hidden="true" />
                        </summary>
                        <p className="px-5 pb-5 text-[15px] text-muted">{f.a}</p>
                    </details>
                ))}
            </div>
        </Section>
    );
}

/* Experience moved to /cv; the home page keeps one paragraph and the way there.
   The id stays "about" so old /#about links still land here. */
function Background() {
    const t = useCopy();
    const lang = useLang();
    return (
        <Section id="about" label={t.exp.label}>
            <p className="max-w-[60ch] text-fg">{t.exp.intro}</p>
            <p className="mt-3 text-muted">{t.exp.open}</p>
            <div className="mt-6 flex flex-wrap items-center gap-2">
                <a href={pathFor({ kind: 'cv', lang })} className="btn">{t.exp.cvPage} →</a>
                <a href={LINKS.cv} target="_blank" rel="noopener" className="btn">{t.exp.cv} <span className="text-faint">PDF</span></a>
            </div>
        </Section>
    );
}

export default function Home() {
    const t = useCopy();
    return (
        <>
            <Hero />
            <Services />
            <Proof />
            <Section id="process" label={t.process.label}>
                <Process />
            </Section>
            <Faq />
            <Background />
            <Contact />
        </>
    );
}
