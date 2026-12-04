import { LINKS } from '../content';
import { pathFor } from '../site/routes';
import { SERVICE_LIST, startingPackage } from '../site/services';
import {
    Arrow, Chat, CombupPhones, Contact, Eyebrow, ExtLink, FaqList, GPat, KlakixShot, PinlyxShot, PriceBig, Sec, SecHead, SeoChart,
    whatsappUrl, useCopy, useLang,
} from '../ui';

/* ------------------------------------------------------------------ hero */

function Hero() {
    const t = useCopy();
    const h = t.hero;
    const lang = useLang();
    return (
        <section className="relative overflow-clip border-b border-line">
            <div className="wrap relative grid gap-y-14 pt-14 pb-16 sm:pt-20 lg:grid-cols-12 lg:gap-x-10 lg:pt-24 lg:pb-24 xl:pt-28 xl:pb-28">
                <div className="relative z-10 lg:col-span-7">
                    <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
                        <Eyebrow>{h.eyebrow}</Eyebrow>
                        <span className="mono inline-flex items-center gap-2 text-[12px] tracking-[0.06em] text-muted">
                            <span className="relative flex h-2 w-2">
                                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60 motion-reduce:hidden" />
                                <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
                            </span>
                            {h.status}
                        </span>
                    </div>
                    <h1 className="h-hero mt-7 max-w-[15ch] sm:mt-9">
                        {h.leadParts[0]}<span className="text-accent-ink">{h.leadParts[1]}</span>{h.leadParts[2]}
                    </h1>
                    <p className="lead mt-7 max-w-[54ch] sm:mt-8">{h.sub}</p>
                    <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                        <a href={whatsappUrl(h.whatsappText)} target="_blank" rel="noopener noreferrer" className="btn btn-accent"><Chat />{h.whatsapp}</a>
                        <a href="#contact" className="btn">{h.project}<Arrow /></a>
                    </div>
                    <dl className="mt-14 grid gap-px overflow-hidden border-t border-line sm:grid-cols-3 sm:gap-6">
                        {h.stats.map(([n, l], i) => (
                            <div key={n} className="flex items-baseline gap-4 border-b border-line py-4 sm:block sm:border-b-0 sm:pt-6 sm:pb-0">
                                <dt className={`num w-[7.2rem] shrink-0 text-[30px] sm:w-auto sm:text-[40px] ${i === 0 ? '!text-accent-ink' : ''}`}>{n}</dt>
                                <dd className="text-[13.5px] leading-snug sm:mt-3">{l}</dd>
                            </div>
                        ))}
                    </dl>
                </div>

                {/* The G: a static picture first, then a canvas that answers the pointer. */}
                <div className="relative lg:col-span-5">
                    <div className="relative h-[330px] sm:h-[440px] lg:absolute lg:inset-0 lg:h-auto">
                        <div
                            data-halftone
                            className="hero-g left-[-24px] top-[-24px] w-[390px] sm:left-[6%] sm:w-[500px] lg:top-1/2 lg:left-[-10%] lg:w-[clamp(540px,50vw,860px)] lg:-translate-y-[54%]"
                        >
                            <span className="gpat gpat-arc" />
                        </div>
                    </div>
                    <aside className="card edge relative z-10 -mt-12 p-6 sm:ml-auto sm:w-[360px] lg:absolute lg:right-0 lg:bottom-[-8px] lg:mt-0">
                        <p className="label">{h.person.eyebrow}</p>
                        <p className="display mt-3 text-[26px] leading-none tracking-[-0.03em]">{h.person.name}</p>
                        <p className="mt-3 text-[14.5px] leading-relaxed">{h.person.text}</p>
                        <a href={pathFor({ kind: 'cv', lang })} className="more mt-5">{h.person.cv}<Arrow /></a>
                    </aside>
                </div>
            </div>
        </section>
    );
}

/* ------------------------------------------------------------------ services */

/* Each card shows a different band of the G in its header strip. */
const STRIP = [
    { right: -24, top: -18 },
    { right: -96, top: -112 },
    { right: -150, top: -58 },
    { right: -54, top: -156 },
    { right: -128, top: -24 },
    { right: -36, top: -96 },
    { right: -170, top: -140 },
    { right: -84, top: -64 },
];

export function ServiceCards({ headingLevel = 3, long = false }: { headingLevel?: 2 | 3; long?: boolean }) {
    const t = useCopy();
    const lang = useLang();
    const H = headingLevel === 2 ? 'h2' : 'h3';
    return (
        <div className={`grid gap-4 sm:grid-cols-2 ${long ? 'lg:grid-cols-2 xl:grid-cols-2' : 'lg:grid-cols-4'}`}>
            {SERVICE_LIST.map((s, i) => {
                const p = s[lang];
                const href = pathFor({ kind: 'service', lang, id: s.id });
                const start = startingPackage(s.id, lang);
                return (
                    <article key={s.id} className="card card-hover group flex flex-col overflow-hidden">
                        <div className="relative h-[104px] overflow-hidden border-b border-line bg-raise" aria-hidden="true">
                            <GPat size={long ? 300 : 260} at={STRIP[i % STRIP.length]} />
                            <span className="mono absolute top-5 left-6 text-[12px] tracking-[0.14em] text-accent-ink sm:left-7">{String(i + 1).padStart(2, '0')}</span>
                        </div>
                        <div className="flex flex-1 flex-col p-6 sm:p-7">
                        <H className="h-card relative max-w-[18ch]">
                            <a href={href} className="after:absolute after:inset-0 after:z-10 after:content-['']">{p.name}</a>
                        </H>
                        <p className="relative mt-3 max-w-[46ch] text-[15px] leading-relaxed">{long ? p.answer : p.cardLead}</p>
                        <div className="relative mt-auto flex flex-wrap items-center gap-x-5 gap-y-2 pt-8">
                            <span className="more">{t.services.more}<Arrow /></span>
                            {long && start && <span className="mono text-[13px] text-faint">{t.services.from} <span className="text-fg">{formatStart(start, t)}</span></span>}
                        </div>
                        </div>
                    </article>
                );
            })}
        </div>
    );
}

function formatStart(pkg: NonNullable<ReturnType<typeof startingPackage>>, t: ReturnType<typeof useCopy>) {
    if (pkg.price === null) return t.ui.quoted;
    const n = pkg.currency === 'USD' ? `$${new Intl.NumberFormat('en-US').format(pkg.price)}` : `${new Intl.NumberFormat('tr-TR').format(pkg.price)} TL`;
    return `${n}${pkg.unit === 'month' ? ` ${t.ui.perMonth}` : ''}`;
}

function Services() {
    const t = useCopy();
    const lang = useLang();
    return (
        <Sec id="services">
            <SecHead
                label={t.services.label}
                title={t.services.h2}
                lead={t.services.lead}
                aside={<a href={pathFor({ kind: 'services', lang })} className="more">{t.services.all}<Arrow /></a>}
            />
            <ServiceCards />
        </Sec>
    );
}

/* ------------------------------------------------------------------ proof */

function Proof() {
    const t = useCopy();
    const lang = useLang();
    const w = t.work;
    return (
        <Sec id="proof" band>
            <SecHead label={t.proof.label} title={t.proof.h2} lead={t.proof.lead} />
            <dl className="grid gap-10 border-t border-line pt-10 sm:grid-cols-3 sm:gap-8">
                {t.proof.stats.map(([n, unit, l], i) => (
                    <div key={l}>
                        <dt className={`num text-[clamp(3.2rem,2rem+4.4vw,6rem)] ${i === 0 ? '!text-accent' : ''}`}>{n}{unit && <small>{unit}</small>}</dt>
                        <dd className="mt-4 max-w-[30ch] text-[15px] leading-snug">{l}</dd>
                    </div>
                ))}
            </dl>

            <div className="mt-20 grid gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
                <div>
                    <h3 className="h-part max-w-[20ch]">{w.seo.title}</h3>
                    <p className="mt-5 max-w-[56ch]">{w.seo.body}</p>
                    <a href={pathFor({ kind: 'service', lang, id: 'seo' })} className="more mt-6">{t.ui.seePricing}: SEO<Arrow /></a>

                    <div className="card edge mt-12 p-6 sm:p-7">
                        <h3 className="h-card">{w.ads.title}</h3>
                        <p className="mt-3 text-[15px] leading-relaxed">{w.ads.body}</p>
                        <a href={pathFor({ kind: 'service', lang, id: 'google-ads' })} className="more mt-5">{t.ui.seePricing}: Google Ads<Arrow /></a>
                    </div>
                </div>
                <div className="card relative overflow-hidden p-6 pt-24 sm:p-10 sm:pt-28">
                    <GPat size={420} at={{ right: -60, top: -300 }} />
                    <SeoChart />
                </div>
            </div>
        </Sec>
    );
}

/* ------------------------------------------------------------------ work */

function Work() {
    const t = useCopy();
    const lang = useLang();
    const w = t.work;
    const p = w.pinlyx;
    const c = w.combup;
    const k = w.klakix;
    const tr = lang === 'tr';
    return (
        <Sec id="work">
            <SecHead label={w.label} title={w.h2} lead={w.lead} />

            <article className="card group overflow-hidden">
                <div className="grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
                    <div className="p-6 sm:p-10">
                        <Eyebrow>{p.proves}</Eyebrow>
                        <h3 className="display mt-5 text-[clamp(2.2rem,1.6rem+2vw,3.2rem)] leading-none">Pinlyx</h3>
                        <p className="mono mt-3 text-[12px] tracking-[0.06em] text-faint">{p.meta}</p>
                        <p className="mt-6 max-w-[52ch]">{p.desc}</p>
                        <dl className="mt-8 grid gap-5 border-t border-line pt-6 sm:grid-cols-3 lg:grid-cols-[auto_auto_1fr] lg:gap-7">
                            {p.stats.map(([a, b]) => (
                                <div key={a}>
                                    <dt className="display whitespace-nowrap text-[20px] tracking-[-0.03em]">{a}</dt>
                                    <dd className="mt-1 text-[13.5px] leading-snug">{b}</dd>
                                </div>
                            ))}
                        </dl>
                        <ExtLink href={LINKS.pinlyx} className="more mt-8">{w.visit} pinlyx.com</ExtLink>
                    </div>
                    <a href={LINKS.pinlyx} target="_blank" rel="noopener noreferrer" className="dots-bg relative block border-line bg-raise pt-8 pl-6 max-lg:border-t sm:pt-12 sm:pl-12 lg:border-l" tabIndex={-1}>
                        <PinlyxShot alt={tr ? 'Pinlyx gelen kutusu: her kanaldan gelen konuşmalar tek listede' : 'Pinlyx inbox: conversations from every channel in one list'} />
                    </a>
                </div>
                <div className="border-t border-line">
                    <h4 className="label px-6 pt-6 sm:px-10">{p.notesTitle}</h4>
                    <ol className="grid gap-x-10 gap-y-8 p-6 pt-5 sm:p-10 sm:pt-6 md:grid-cols-3">
                        {p.notes.map((n, i) => (
                            <li key={n.title}>
                                <span className="mono text-[12px] tracking-[0.14em] text-accent-ink">{String(i + 1).padStart(2, '0')}</span>
                                <h5 className="mt-2 font-semibold leading-snug text-fg">{n.title}</h5>
                                <p className="mt-2 text-[14.5px] leading-relaxed">{n.body}</p>
                            </li>
                        ))}
                    </ol>
                </div>
            </article>

            <div className="mt-4 grid gap-4 md:grid-cols-2">
                <article className="card group flex flex-col overflow-hidden">
                    <a href={LINKS.combup} target="_blank" rel="noopener noreferrer" tabIndex={-1} className="block">
                        <CombupPhones className="h-[300px] !rounded-none !border-0 border-b !border-line pt-12 sm:h-[380px]" alts={tr ? ['Sanal deneme', 'Yapay zekâ stil asistanı sohbeti', 'Fiyat geçmişiyle ürün'] : ['Virtual try-on', 'AI stylist chat', 'Product with price history']} />
                    </a>
                    <div className="flex flex-1 flex-col p-6 sm:p-10">
                        <Eyebrow>{c.proves}</Eyebrow>
                        <h3 className="display mt-4 text-[34px] leading-none">Combup</h3>
                        <p className="mono mt-3 text-[12px] tracking-[0.06em] text-faint">{c.meta}</p>
                        <p className="mt-5">{c.desc}</p>
                        <ExtLink href={LINKS.combup} className="more mt-auto pt-7">{w.visit} combup.com</ExtLink>
                    </div>
                </article>
                <article className="card group flex flex-col overflow-hidden">
                    <a href={LINKS.klakix} target="_blank" rel="noopener noreferrer" tabIndex={-1} className="dots-bg block h-[300px] overflow-hidden border-b border-line bg-raise px-6 pt-12 sm:h-[380px] sm:px-10">
                        <KlakixShot alt={k.alt} />
                    </a>
                    <div className="flex flex-1 flex-col p-6 sm:p-10">
                        <Eyebrow>{k.proves}</Eyebrow>
                        <h3 className="display mt-4 text-[34px] leading-none">Klakix</h3>
                        <p className="mono mt-3 text-[12px] tracking-[0.06em] text-faint">{k.meta}</p>
                        <p className="mt-5">{k.desc}</p>
                        <ExtLink href={LINKS.klakix} className="more mt-auto pt-7">{w.visit} klakix.com</ExtLink>
                    </div>
                </article>
            </div>
        </Sec>
    );
}

/* ------------------------------------------------------------------ process */

export function Process({ heading = 'h3' }: { heading?: 'h2' | 'h3' }) {
    const t = useCopy();
    const H = heading;
    return (
        <ol className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {t.process.steps.map((s, i) => (
                <li key={s.title} className="relative border-t border-line pt-7">
                    <span className="absolute -top-px left-0 h-[3px] w-12 bg-accent" aria-hidden="true" />
                    <span className="num text-[52px] !text-accent-ink">{String(i + 1).padStart(2, '0')}</span>
                    <H className="h-card mt-5">{s.title}</H>
                    <p className="mt-3 text-[15px] leading-relaxed">{s.text}</p>
                </li>
            ))}
        </ol>
    );
}

/* ------------------------------------------------------------------ prices */

export function PriceBoard() {
    const t = useCopy();
    const lang = useLang();
    return (
        <div className="grid gap-x-16 lg:grid-cols-2">
            {[SERVICE_LIST.slice(0, 4), SERVICE_LIST.slice(4)].map((half, h) => (
                <ul key={h} className={h === 1 ? 'max-lg:-mt-px' : ''}>
                    {half.map((s) => {
                        const p = s[lang];
                        const start = startingPackage(s.id, lang);
                        return (
                            <li key={s.id} className="board-row group">
                                <div className="min-w-0">
                                    <h3 className="text-[17px] leading-snug font-semibold tracking-[-0.01em] text-fg">
                                        <a href={`${pathFor({ kind: 'service', lang, id: s.id })}#pricing`} className="transition-colors group-hover:text-accent-ink">{p.name}</a>
                                    </h3>
                                    <p className="mono mt-1.5 text-[12px] tracking-[0.04em] text-faint">
                                        {start ? start.name : p.pricing.packages[0]?.name}
                                        {start?.delivery ? ` · ${start.delivery}` : ''}
                                    </p>
                                </div>
                                <div className="text-right">
                                    {start && start.price !== null && <span className="label mr-2 !tracking-[0.1em]">{t.services.from}</span>}
                                    <PriceBig pkg={start} className={start ? 'text-[30px] sm:text-[34px]' : 'text-[22px] !tracking-[-0.02em]'} />
                                    {start && start.price !== null && <span className="mono ml-1.5 text-[12px] text-faint">{start.unit === 'month' ? t.ui.perMonth : t.ui.once}</span>}
                                </div>
                            </li>
                        );
                    })}
                </ul>
            ))}
        </div>
    );
}

function Prices() {
    const t = useCopy();
    const lang = useLang();
    return (
        <Sec id="prices">
            <SecHead
                label={t.prices.label}
                title={t.prices.h2}
                lead={t.prices.lead}
                aside={<a href={pathFor({ kind: 'services', lang })} className="more">{t.services.all}<Arrow /></a>}
            />
            <PriceBoard />
            <p className="mt-6 max-w-[70ch] text-[14px] text-faint">{t.services.note}</p>
        </Sec>
    );
}

/* ------------------------------------------------------------------ faq, about */

function Faq() {
    const t = useCopy();
    return (
        <Sec id="faq" band>
            <div className="grid gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-20">
                <div>
                    <Eyebrow>{t.faq.label}</Eyebrow>
                    <h2 className="h-sec mt-5">{t.faq.h2}</h2>
                    <a href={whatsappUrl(t.hero.whatsappText)} target="_blank" rel="noopener noreferrer" className="btn mt-8"><Chat />{t.hero.whatsapp}</a>
                </div>
                <FaqList items={t.faq.items} />
            </div>
        </Sec>
    );
}

/* Experience lives on /cv; here the person behind the studio, in short.
   The id stays "about" so old /#about links still land here. */
function About() {
    const t = useCopy();
    const lang = useLang();
    return (
        <Sec id="about">
            <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-20">
                <div>
                    <Eyebrow>{t.about.label}</Eyebrow>
                    <h2 className="display mt-5 text-[clamp(2.6rem,1.6rem+3.6vw,4.6rem)] leading-[0.98] tracking-[-0.04em]">Emirhan Güven</h2>
                    <p className="mono mt-4 text-[12.5px] tracking-[0.08em] text-faint">{t.about.role}</p>
                    <dl className="mt-10 grid grid-cols-3 gap-6 border-t border-line pt-6">
                        {t.about.facts.map(([n, l]) => (
                            <div key={l}>
                                <dt className="num text-[34px] sm:text-[44px]">{n}</dt>
                                <dd className="mt-2 text-[13px] leading-snug">{l}</dd>
                            </div>
                        ))}
                    </dl>
                </div>
                <div className="relative lg:pt-12">
                    <p className="text-[18px] leading-relaxed text-fg sm:text-[20px]">{t.exp.intro}</p>
                    <p className="mt-5">{t.exp.open}</p>
                    <div className="mt-9 flex flex-wrap gap-3">
                        <a href={pathFor({ kind: 'cv', lang })} className="btn">{t.exp.cvPage}<Arrow /></a>
                        <a href={LINKS.cv} target="_blank" rel="noopener" className="btn">{t.exp.cv} <span className="mono text-[12px] text-faint">PDF</span></a>
                    </div>
                    <p className="mono mt-8 flex flex-wrap gap-x-5 gap-y-2 text-[12.5px] tracking-[0.06em]">
                        <ExtLink href={LINKS.linkedin} className="hover:text-fg">LinkedIn</ExtLink>
                        <ExtLink href={LINKS.github} className="hover:text-fg">GitHub</ExtLink>
                        <ExtLink href={LINKS.x} className="hover:text-fg">X</ExtLink>
                    </p>
                </div>
            </div>
        </Sec>
    );
}

export default function Home() {
    const t = useCopy();
    return (
        <>
            <Hero />
            <Services />
            <Proof />
            <Work />
            <Sec id="process" band>
                <SecHead label={t.process.label} title={t.process.h2} />
                <Process />
            </Sec>
            <Prices />
            <Faq />
            <About />
            <Contact />
        </>
    );
}
