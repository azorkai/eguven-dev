import type { ReactNode } from 'react';
import { pathFor } from '../site/routes';
import { SERVICES, startingPackage } from '../site/services';
import type { Block, Package, ServiceId } from '../site/types';
import { Arrow, Chat, Contact, Crumbs, Eyebrow, GPat, PriceBig, ProofImage, Ticks, crop, whatsappUrl, useCopy, useLang } from '../ui';

export function DataTable({ head, rows, caption }: { head: string[]; rows: string[][]; caption?: string }) {
    return (
        <div className="overflow-x-auto rounded-[14px] border border-line bg-card">
            <table className="dtable">
                {caption && <caption className="mono px-4 pt-4 text-left text-[12px] text-faint">{caption}</caption>}
                <thead>
                    <tr>{head.map((h, i) => <th key={h + i} scope="col">{h}</th>)}</tr>
                </thead>
                <tbody>
                    {rows.map((r) => (
                        <tr key={r.join('|')}>
                            {r.map((c, i) => (i === 0 ? <th key={i} scope="row">{c}</th> : <td key={i} data-label={head[i]}>{c}</td>))}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

/* A content section with a real, descriptive H2. */
export function Part({ id, title, children, wide = false }: { id?: string; title: string; children: ReactNode; wide?: boolean }) {
    return (
        <section id={id} className="reveal scroll-mt-28 border-t border-line pt-10 pb-16 first:border-t-0 first:pt-0 sm:pb-20">
            <h2 className={`h-part mb-8 ${wide ? 'max-w-[26ch]' : 'max-w-[24ch]'}`}>{title}</h2>
            {children}
        </section>
    );
}

/* Page head for content pages: breadcrumb, eyebrow, H1, the answer, actions,
   and on wide screens a side card. A cropped G sits behind the right edge. */
export function PageHero({ crumbs, eyebrow, h1, answer, children, side }: { crumbs: [string, string | null][]; eyebrow: string; h1: string; answer: string; children?: ReactNode; side?: ReactNode }) {
    return (
        <section className="relative overflow-clip border-b border-line">
            <GPat size={720} arc at={{ right: -300, top: -260 }} className="opacity-90 max-sm:!top-[-190px] max-sm:!right-[-190px] max-sm:!w-[300px]" />
            <div className="wrap relative pt-8 pb-14 sm:pt-10 sm:pb-20">
                <Crumbs items={crumbs} />
                <div className={`mt-10 grid gap-12 sm:mt-14 ${side ? 'lg:grid-cols-[minmax(0,1fr)_380px] lg:gap-16' : ''}`}>
                    <div className="max-w-[860px]">
                        <Eyebrow>{eyebrow}</Eyebrow>
                        <h1 className="h-page mt-6">{h1}</h1>
                        <p className="mt-7 max-w-[64ch] text-[18px] leading-relaxed text-fg sm:text-[20px]">{answer}</p>
                        {children}
                    </div>
                    {side && <div className="lg:pt-10">{side}</div>}
                </div>
            </div>
        </section>
    );
}

export function Toc({ items }: { items: [string, string][] }) {
    const t = useCopy();
    return (
        <nav aria-label={t.ui.toc.title} className="sticky top-[100px] max-lg:hidden">
            <p className="label mb-4">{t.ui.toc.title}</p>
            <ol className="space-y-1 border-l border-line">
                {items.map(([id, name]) => (
                    <li key={id}>
                        <a href={`#${id}`} className="-ml-px block border-l border-transparent py-1.5 pl-4 text-[14px] text-muted transition-colors hover:border-accent hover:text-fg">{name}</a>
                    </li>
                ))}
            </ol>
        </nav>
    );
}

function PackageCard({ k }: { k: Package }) {
    const t = useCopy();
    return (
        <article className="card flex flex-col p-6 sm:p-7">
            <h3 className="h-card">{k.name}</h3>
            <p className="label mt-2">{k.unit === 'month' ? t.ui.monthly : t.ui.once}</p>
            <div className="mt-6 flex flex-wrap items-baseline gap-x-2">
                {k.from && k.price !== null && <span className="label !tracking-[0.1em]">{t.services.from}</span>}
                <PriceBig pkg={k} className={k.price === null ? 'text-[30px] !tracking-[-0.02em]' : 'text-[44px]'} />
                {k.price !== null && k.unit === 'month' && <span className="mono text-[13px] text-faint">{t.ui.perMonth}</span>}
            </div>
            {k.delivery && <p className="mt-5"><span className="pill">{t.ui.delivery}: {k.delivery}</span></p>}
            <p className="mt-6 border-t border-line pt-5 text-[15px] leading-relaxed text-fg">{k.summary}</p>
            {k.items.length > 0 && <Ticks items={k.items} className="mt-4 !text-[14.5px]" />}
        </article>
    );
}

function ExtraBlock({ b, id }: { b: Block; id: string }) {
    return (
        <Part id={id} title={b.h2} wide>
            <div className="max-w-[760px] space-y-5">
                {b.paragraphs?.map((p) => <p key={p}>{p}</p>)}
                {b.list && <Ticks items={b.list} />}
            </div>
            {b.table && <div className="mt-6"><DataTable {...b.table} /></div>}
        </Part>
    );
}

export default function ServicePage({ id }: { id: ServiceId }) {
    const t = useCopy();
    const lang = useLang();
    const s = SERVICES[id];
    const p = s[lang];
    const start = startingPackage(id, lang);
    const toc = t.ui.toc;
    const n = p.pricing.packages.length;

    return (
        <>
            <PageHero
                crumbs={[
                    [t.nav.home, pathFor({ kind: 'home', lang })],
                    [t.ui.index.h1, pathFor({ kind: 'services', lang })],
                    [p.name, null],
                ]}
                eyebrow={p.name}
                h1={p.h1}
                answer={p.answer}
                side={
                    <aside className="card edge p-6 sm:p-7">
                        <p className="label">{t.ui.start}</p>
                        <div className="mt-4 flex flex-wrap items-baseline gap-x-2">
                            <PriceBig pkg={start} className={start ? 'text-[52px]' : 'text-[34px] !tracking-[-0.02em]'} />
                            {start && start.price !== null && <span className="mono text-[13px] text-faint">{start.unit === 'month' ? t.ui.perMonth : t.ui.once}</span>}
                        </div>
                        {start && <p className="mt-3 text-[14.5px] leading-relaxed">{start.name}{start.delivery ? ` · ${start.delivery}` : ''}</p>}
                        <div className="mt-6 flex flex-col gap-2.5">
                            <a href={whatsappUrl(p.cta.whatsappText)} target="_blank" rel="noopener noreferrer" className="btn btn-accent"><Chat />{t.ui.talk}</a>
                            <a href="#pricing" className="btn">{t.ui.allPackages}<Arrow /></a>
                        </div>
                    </aside>
                }
            >
                {p.intro.map((x) => <p key={x} className="mt-5 max-w-[64ch]">{x}</p>)}
            </PageHero>

            <div className="wrap grid gap-12 py-16 sm:py-20 lg:grid-cols-[200px_minmax(0,1fr)] lg:gap-16">
                <div>
                    <Toc
                        items={[
                            ['for-who', toc.fit],
                            ['included', toc.included],
                            ['pricing', toc.pricing],
                            ['process', toc.process],
                            ['proof', toc.proof],
                            ['faq', toc.faq],
                        ]}
                    />
                </div>
                <div className="min-w-0">
                    <Part id="for-who" title={p.forWho.h2}>
                        <div className="grid gap-4 md:grid-cols-2">
                            <div className="card p-6 sm:p-7">
                                <h3 className="label mb-5 !text-accent-ink">{t.ui.fits}</h3>
                                <Ticks items={p.forWho.fits} />
                            </div>
                            <div className="card p-6 sm:p-7">
                                <h3 className="label mb-5">{t.ui.notFit}</h3>
                                <Ticks items={p.forWho.notFit} muted />
                            </div>
                        </div>
                    </Part>

                    <Part id="included" title={p.included.h2}>
                        <div className="grid-lines md:grid-cols-2">
                            {p.included.items.map((it, i) => (
                                <div key={it.name} className="p-6 sm:p-7">
                                    <span className="mono text-[12px] tracking-[0.14em] text-accent-ink">{String(i + 1).padStart(2, '0')}</span>
                                    <h3 className="mt-2 text-[17px] font-semibold tracking-[-0.01em] text-fg">{it.name}</h3>
                                    <p className="mt-2 text-[15px] leading-relaxed">{it.text}</p>
                                </div>
                            ))}
                        </div>
                    </Part>

                    <Part id="pricing" title={p.pricing.h2}>
                        {p.pricing.intro && <p className="-mt-2 mb-8 max-w-[64ch]">{p.pricing.intro}</p>}
                        <div className={`grid gap-4 ${n === 1 ? 'max-w-[460px]' : n === 2 || n === 4 ? 'md:grid-cols-2' : 'md:grid-cols-2 xl:grid-cols-3'}`}>
                            {p.pricing.packages.map((k) => <PackageCard key={k.name + k.summary} k={k} />)}
                        </div>
                        <p className="mt-6 max-w-[70ch] text-[14px] text-faint">{p.pricing.note}</p>
                    </Part>

                    <Part id="process" title={p.process.h2}>
                        <ol className="max-w-[760px]">
                            {p.process.steps.map((st, i) => (
                                <li key={st.title} className="grid grid-cols-[3.2rem_minmax(0,1fr)] gap-4 border-t border-line py-6 first:border-t-0 first:pt-0 sm:grid-cols-[4.5rem_minmax(0,1fr)]">
                                    <span className="num text-[34px] !text-accent-ink sm:text-[40px]">{String(i + 1).padStart(2, '0')}</span>
                                    <div>
                                        <h3 className="text-[18px] font-semibold tracking-[-0.01em] text-fg">{st.title}</h3>
                                        <p className="mt-1.5 text-[15.5px] leading-relaxed">{st.text}</p>
                                    </div>
                                </li>
                            ))}
                        </ol>
                    </Part>

                    <Part id="proof" title={p.proof.h2}>
                        <div className="max-w-[760px] space-y-5">
                            {p.proof.paragraphs.map((x) => <p key={x}>{x}</p>)}
                        </div>
                        {p.proof.visual && <div className="mt-10"><ProofImage visual={p.proof.visual} /></div>}
                    </Part>

                    {p.extra.map((b, i) => <ExtraBlock key={b.h2} b={b} id={`more-${i + 1}`} />)}

                    <Part id="faq" title={p.faq.h2}>
                        <div className="max-w-[820px] border-t border-line">
                            {p.faq.items.map((f) => (
                                <div key={f.q} className="border-b border-line py-6">
                                    <h3 className="text-[17.5px] leading-snug font-semibold tracking-[-0.01em] text-fg">{f.q}</h3>
                                    <p className="mt-2.5 text-[15.5px] leading-relaxed">{f.a}</p>
                                </div>
                            ))}
                        </div>
                    </Part>
                </div>
            </div>

            <section className="sec band relative overflow-clip border-t border-line">
                <div className="wrap reveal">
                    <Eyebrow>{t.ui.related}</Eyebrow>
                    <ul className="mt-8 grid gap-4 md:grid-cols-2">
                        {s.related.map((rid, i) => {
                            const r = SERVICES[rid][lang];
                            return (
                                <li key={rid} className="card card-hover group overflow-hidden">
                                    <GPat size={190} at={crop(i + 3)} />
                                    <a href={pathFor({ kind: 'service', lang, id: rid })} className="relative block h-full p-6 pr-24 sm:p-7 sm:pr-32">
                                        <span className="h-card block">{r.name}</span>
                                        <span className="mt-2 block text-[15px] leading-relaxed">{r.cardLead}</span>
                                        <span className="more mt-6">{t.services.more}<Arrow /></span>
                                    </a>
                                </li>
                            );
                        })}
                    </ul>
                </div>
            </section>

            <Contact title={p.cta.h2} body={p.cta.text} whatsappText={p.cta.whatsappText} />
        </>
    );
}
