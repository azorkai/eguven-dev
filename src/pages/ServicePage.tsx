import { pathFor } from '../site/routes';
import { SERVICES, startingPackage } from '../site/services';
import type { Block, ServiceId } from '../site/types';
import { Bullets, Contact, Part, PriceText, ProofImage, whatsappUrl, useCopy, useLang } from '../ui';

export function Crumbs({ items }: { items: [string, string | null][] }) {
    const t = useCopy();
    return (
        <nav aria-label={t.ui.breadcrumb} className="mono pt-10 text-xs text-faint sm:pt-14">
            <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
                {items.map(([name, href], i) => (
                    <li key={name} className="flex items-center gap-2">
                        {i > 0 && <span aria-hidden="true">/</span>}
                        {href ? <a href={href} className="hover:text-fg">{name}</a> : <span aria-current="page" className="text-muted">{name}</span>}
                    </li>
                ))}
            </ol>
        </nav>
    );
}

export function DataTable({ head, rows, caption }: { head: string[]; rows: string[][]; caption?: string }) {
    return (
        <div className="overflow-x-auto rounded-xl border border-line">
            <table className="dtable w-full text-left text-[14px]">
                {caption && <caption className="mono px-4 pt-4 text-left text-xs text-faint">{caption}</caption>}
                <thead>
                    <tr>{head.map((h) => <th key={h} scope="col">{h}</th>)}</tr>
                </thead>
                <tbody>
                    {rows.map((r) => (
                        <tr key={r.join('|')}>
                            {r.map((c, i) => (i === 0 ? <th key={i} scope="row">{c}</th> : <td key={i}>{c}</td>))}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

function ExtraBlock({ b }: { b: Block }) {
    return (
        <Part title={b.h2}>
            <div className="space-y-4">
                {b.paragraphs?.map((p) => <p key={p} className="text-muted">{p}</p>)}
                {b.list && <Bullets items={b.list} />}
                {b.table && <DataTable {...b.table} />}
            </div>
        </Part>
    );
}

function Pricing({ id }: { id: ServiceId }) {
    const t = useCopy();
    const lang = useLang();
    const p = SERVICES[id][lang].pricing;
    return (
        <Part id="pricing" title={p.h2}>
            {p.intro && <p className="mb-6 text-muted">{p.intro}</p>}
            <div className="ptable overflow-hidden rounded-xl border border-line">
                <table className="w-full text-left">
                    <thead>
                        <tr>
                            <th scope="col">{t.ui.package}</th>
                            <th scope="col">{t.ui.price}</th>
                            <th scope="col">{t.ui.included}</th>
                        </tr>
                    </thead>
                    <tbody>
                        {p.packages.map((k) => (
                            <tr key={k.name + k.summary}>
                                <th scope="row">
                                    <span className="block font-semibold text-fg">{k.name}</span>
                                    {k.delivery && <span className="mono mt-1 block text-xs font-normal text-faint">{t.ui.delivery}: {k.delivery}</span>}
                                </th>
                                <td className="mono whitespace-nowrap text-fg"><PriceText pkg={k} showFrom /></td>
                                <td>
                                    <p className="text-[15px] text-fg">{k.summary}</p>
                                    {k.items.length > 0 && <Bullets items={k.items} className="mt-2 !text-[14px]" />}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            <p className="mt-4 text-sm text-faint">{p.note}</p>
        </Part>
    );
}

export default function ServicePage({ id }: { id: ServiceId }) {
    const t = useCopy();
    const lang = useLang();
    const s = SERVICES[id];
    const p = s[lang];
    const start = startingPackage(id, lang);

    return (
        <>
            <Crumbs
                items={[
                    [t.nav.home, pathFor({ kind: 'home', lang })],
                    [t.ui.index.h1, pathFor({ kind: 'services', lang })],
                    [p.name, null],
                ]}
            />

            <header className="pt-8">
                <h1 className="text-[34px] leading-[1.1] font-semibold tracking-[-0.035em] text-fg sm:text-[42px]">{p.h1}</h1>
                <p className="mt-6 text-lg leading-relaxed text-fg">{p.answer}</p>
                {p.intro.map((x) => <p key={x} className="mt-4 text-muted">{x}</p>)}
                <div className="mt-8 flex flex-wrap items-center gap-3">
                    <a href={whatsappUrl(p.cta.whatsappText)} target="_blank" rel="noopener noreferrer" className="btn btn-solid">{t.ui.talk}</a>
                    <a href="#pricing" className="btn">{t.ui.seePricing}</a>
                    {start && (
                        <span className="mono text-sm text-faint">
                            {t.services.from} <span className="text-fg"><PriceText pkg={start} /></span>
                        </span>
                    )}
                </div>
            </header>

            <Part title={p.forWho.h2}>
                <div className="grid gap-8 sm:grid-cols-2">
                    <div>
                        <h3 className="label mb-4">{t.ui.fits}</h3>
                        <Bullets items={p.forWho.fits} />
                    </div>
                    <div>
                        <h3 className="label mb-4">{t.ui.notFit}</h3>
                        <Bullets items={p.forWho.notFit} />
                    </div>
                </div>
            </Part>

            <Part title={p.included.h2}>
                <div className="grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2">
                    {p.included.items.map((it) => (
                        <div key={it.name} className="bg-bg p-5">
                            <h3 className="font-semibold tracking-[-0.01em] text-fg">{it.name}</h3>
                            <p className="mt-1.5 text-[15px] text-muted">{it.text}</p>
                        </div>
                    ))}
                </div>
            </Part>

            <Pricing id={id} />

            <Part title={p.process.h2}>
                <ol className="space-y-6">
                    {p.process.steps.map((st, i) => (
                        <li key={st.title} className="grid gap-1 sm:grid-cols-[3rem_1fr]">
                            <span className="mono pt-0.5 text-xs text-accent">0{i + 1}</span>
                            <div>
                                <h3 className="font-semibold tracking-[-0.01em] text-fg">{st.title}</h3>
                                <p className="mt-1 text-[15px] text-muted">{st.text}</p>
                            </div>
                        </li>
                    ))}
                </ol>
            </Part>

            <Part title={p.proof.h2}>
                <div className="space-y-4">
                    {p.proof.paragraphs.map((x) => <p key={x} className="text-muted">{x}</p>)}
                </div>
                {p.proof.visual && <div className="mt-8"><ProofImage visual={p.proof.visual} /></div>}
            </Part>

            {p.extra.map((b) => <ExtraBlock key={b.h2} b={b} />)}

            <Part id="faq" title={p.faq.h2}>
                <div className="divide-y divide-line rounded-xl border border-line">
                    {p.faq.items.map((f) => (
                        <div key={f.q} className="px-5 py-5">
                            <h3 className="font-semibold tracking-[-0.01em] text-fg">{f.q}</h3>
                            <p className="mt-2 text-[15px] text-muted">{f.a}</p>
                        </div>
                    ))}
                </div>
            </Part>

            <Part title={t.ui.related}>
                <ul className="grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2">
                    {s.related.map((rid) => {
                        const r = SERVICES[rid][lang];
                        return (
                            <li key={rid} className="bg-bg">
                                <a href={pathFor({ kind: 'service', lang, id: rid })} className="block h-full p-5 transition-colors hover:bg-raise">
                                    <span className="font-semibold text-fg">{r.name} →</span>
                                    <span className="mt-1.5 block text-[15px] text-muted">{r.cardLead}</span>
                                </a>
                            </li>
                        );
                    })}
                </ul>
            </Part>

            <Contact title={p.cta.h2} body={p.cta.text} whatsappText={p.cta.whatsappText} />
        </>
    );
}
