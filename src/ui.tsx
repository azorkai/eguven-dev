/* Shared pieces for the server-rendered pages. Nothing here runs in the browser:
   the page ships as HTML, and src/client.ts adds the few behaviours it needs
   (theme, menu, hero canvas, contact form). Interactive bits are marked with
   data-* attributes for it. */
/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, type CSSProperties, type ReactNode } from 'react';
import { COPY, LINKS, SEO_CLICKS, type Copy } from './content';
import { formatPrice } from './site/services';
import type { Lang, Package, ProofVisual } from './site/types';

/* ------------------------------------------------------------------ context */

export const LangCtx = createContext<Lang>('en');
export const useLang = () => useContext(LangCtx);
export const useCopy = (): Copy => COPY[useContext(LangCtx)];

/* ------------------------------------------------------------------ icons */

export const Arrow = ({ className = '', size = 14 }: { className?: string; size?: number }) => (
    <svg viewBox="0 0 16 16" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.7" className={className} aria-hidden="true">
        <path d="M2.5 8h10.5M9 4l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);
export const ArrowUp = ({ className = '' }: { className?: string }) => (
    <svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="1.7" className={className} aria-hidden="true">
        <path d="M5 11 11 5M6 5h5v5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);
export const Chat = () => (
    <svg viewBox="0 0 20 20" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
        <path d="M10 2.75a7.25 7.25 0 0 0-6.3 10.83L2.75 17.25l3.77-.93A7.25 7.25 0 1 0 10 2.75Z" strokeLinejoin="round" />
        <path d="M7.25 8.6c.2 1.9 2.1 3.8 4 4.1l.9-1.1 1.6.7c-.1 1-1 1.6-2 1.5-2.9-.3-5.4-2.8-5.6-5.7-.1-1 .5-1.9 1.5-2l.7 1.6-1.1.9Z" fill="currentColor" stroke="none" />
    </svg>
);
export const Sun = ({ className = '' }: { className?: string }) => (
    <svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.5" className={className} aria-hidden="true">
        <circle cx="8" cy="8" r="3" />
        <path d="M8 1.5v1.2M8 13.3v1.2M1.5 8h1.2M13.3 8h1.2M3.4 3.4l.85.85M11.75 11.75l.85.85M3.4 12.6l.85-.85M11.75 4.25l.85-.85" strokeLinecap="round" />
    </svg>
);
export const Moon = ({ className = '' }: { className?: string }) => (
    <svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.5" className={className} aria-hidden="true">
        <path d="M13.5 9.6A5.5 5.5 0 0 1 6.4 2.5a5.5 5.5 0 1 0 7.1 7.1Z" strokeLinejoin="round" />
    </svg>
);

/* ------------------------------------------------------------------ brand */

export function Mark({ size = 20 }: { size?: number }) {
    return <span className="mark" style={{ width: size, height: size }} aria-hidden="true" />;
}

export function Lockup({ size = 26 }: { size?: number }) {
    return (
        <span className="lockup">
            <Mark size={size} />
            <span className="lockup-word">GÜVEN YAZILIM</span>
        </span>
    );
}

/* A large cropped G. `at` places it inside a positioned parent. */
export function GPat({ size, at, arc = false, className = '' }: { size: number | string; at: CSSProperties; arc?: boolean; className?: string }) {
    return <span aria-hidden="true" className={`gpat ${arc ? 'gpat-arc' : ''} ${className}`} style={{ width: size, ...at }} />;
}

/* Different crops of the G for a run of cards, so no two look the same. */
const CROPS: CSSProperties[] = [
    { right: -70, bottom: -96 },
    { right: -118, bottom: -40 },
    { right: -36, bottom: -122 },
    { right: -132, bottom: -112 },
    { right: -58, bottom: -64 },
    { right: -104, bottom: -100 },
    { right: -24, bottom: -98 },
    { right: -140, bottom: -58 },
];
export const crop = (i: number) => CROPS[i % CROPS.length];

export const whatsappUrl = (text: string) => `${LINKS.whatsapp}?text=${encodeURIComponent(text)}`;

/* ------------------------------------------------------------------ layout */

export function Eyebrow({ children, className = '' }: { children: ReactNode; className?: string }) {
    return <p className={`eyebrow ${className}`}>{children}</p>;
}

/* A page band: full width, its own vertical rhythm, a thin rule above the next. */
export function Sec({ id, children, className = '', band = false }: { id?: string; children: ReactNode; className?: string; band?: boolean }) {
    return (
        <section id={id} className={`sec relative overflow-clip ${band ? 'band' : ''} ${className}`}>
            <div className="wrap reveal relative">{children}</div>
        </section>
    );
}

/* Eyebrow + real H2 + lead. `aside` sits on the right on wide screens. */
export function SecHead({ label, title, lead, aside, className = '' }: { label: string; title: string; lead?: string; aside?: ReactNode; className?: string }) {
    return (
        <div className={`mb-12 flex flex-col gap-6 sm:mb-16 lg:flex-row lg:items-end lg:justify-between ${className}`}>
            <div className="max-w-[760px]">
                <Eyebrow>{label}</Eyebrow>
                <h2 className="h-sec mt-5">{title}</h2>
                {lead && <p className="lead mt-5 max-w-[62ch]">{lead}</p>}
            </div>
            {aside && <div className="shrink-0">{aside}</div>}
        </div>
    );
}

export function Ticks({ items, className = '', muted = false }: { items: string[]; className?: string; muted?: boolean }) {
    return (
        <ul className={`ticks ${muted ? 'ticks-muted' : ''} space-y-2.5 text-[15.5px] leading-relaxed ${className}`}>
            {items.map((p) => <li key={p}>{p}</li>)}
        </ul>
    );
}

export function ExtLink({ href, children, className = '' }: { href: string; children: ReactNode; className?: string }) {
    return (
        <a href={href} target="_blank" rel="noopener noreferrer" className={`inline-flex items-center gap-1.5 ${className}`}>
            {children}
            <ArrowUp className="opacity-70" />
        </a>
    );
}

export function Crumbs({ items }: { items: [string, string | null][] }) {
    const t = useCopy();
    return (
        <nav aria-label={t.ui.breadcrumb} className="mono text-[12px] tracking-[0.06em] text-faint">
            <ol className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                {items.map(([name, href], i) => (
                    <li key={name} className="flex items-center gap-2.5">
                        {i > 0 && <span aria-hidden="true" className="text-line">/</span>}
                        {href ? <a href={href} className="transition-colors hover:text-fg">{name}</a> : <span aria-current="page" className="text-muted">{name}</span>}
                    </li>
                ))}
            </ol>
        </nav>
    );
}

/* ------------------------------------------------------------------ prices */

export function PriceText({ pkg, showFrom = false }: { pkg: Package | null; showFrom?: boolean }) {
    const t = useCopy();
    if (!pkg || pkg.price === null) return <span>{t.ui.quoted}</span>;
    return (
        <span>
            {showFrom && pkg.from && <span className="text-faint">{t.services.from} </span>}
            {formatPrice(pkg.price, pkg.currency)}
            <span className="text-faint"> {pkg.unit === 'month' ? t.ui.perMonth : t.ui.once}</span>
        </span>
    );
}

/* The price as a big number, currency small beside it (as on the brand sheets). */
export function PriceBig({ pkg, className = '' }: { pkg: Package | null; className?: string }) {
    const t = useCopy();
    if (!pkg || pkg.price === null) return <span className={`num ${className}`}>{t.ui.quoted}</span>;
    const n = new Intl.NumberFormat(pkg.currency === 'TRY' ? 'tr-TR' : 'en-US').format(pkg.price);
    return pkg.currency === 'USD'
        ? <span className={`num ${className}`}><small className="!ml-0 !mr-[0.06em] align-[0.42em]">$</small>{n}</span>
        : <span className={`num ${className}`}>{n}<small>TL</small></span>;
}

/* ------------------------------------------------------------------ proof */

export function SeoChart({ compact = false }: { compact?: boolean }) {
    const t = useCopy();
    const lang = useLang();
    const w = t.work.seo;
    const max = Math.max(...SEO_CLICKS.map((d) => d.value));
    const nf = new Intl.NumberFormat(lang === 'tr' ? 'tr-TR' : 'en-US');
    const label = SEO_CLICKS.map((d, i) => `${w.months[i]} ${nf.format(d.value)}`).join(', ');
    return (
        <figure className="reveal">
            <div role="img" aria-label={`${w.unit}: ${label}`} className={compact ? 'h-[240px] sm:h-[280px]' : 'h-[280px] sm:h-[360px]'}>
                <div className="bars">
                    {SEO_CLICKS.map((d) => (
                        <div key={d.key} className="bar">
                            <span className="bar-v text-center">{nf.format(d.value)}</span>
                            <span className="bar-b" style={{ height: `${Math.max((d.value / max) * 78, 4)}%` }} />
                        </div>
                    ))}
                </div>
            </div>
            <div className="bars !h-auto border-t border-line">
                {SEO_CLICKS.map((d, i) => (
                    <span key={d.key} className={`label bar-m ${i === SEO_CLICKS.length - 1 ? '!text-fg' : ''}`}>{w.months[i]}</span>
                ))}
            </div>
            <figcaption className="label mt-6 !normal-case !tracking-[0.04em]">{w.unit} · {w.source}</figcaption>
        </figure>
    );
}

export function Frame({ url, children, className = '' }: { url: string; children: ReactNode; className?: string }) {
    return (
        <div className={`frame ${className}`}>
            <div className="frame-bar" aria-hidden="true"><i /><i /><i /><span>{url}</span></div>
            {children}
        </div>
    );
}

export function PinlyxShot({ alt }: { alt: string }) {
    return (
        <Frame url="pinlyx.com">
            <img src="/media/work/pinlyx-inbox-light.webp" srcSet="/media/work/pinlyx-inbox-light-800.webp 800w, /media/work/pinlyx-inbox-light.webp 1600w" sizes="(min-width: 1024px) 680px, 92vw" width={1600} height={1000} alt={alt} className="only-light" loading="lazy" decoding="async" />
            <img src="/media/work/pinlyx-inbox-dark.webp" srcSet="/media/work/pinlyx-inbox-dark-800.webp 800w, /media/work/pinlyx-inbox-dark.webp 1600w" sizes="(min-width: 1024px) 680px, 92vw" width={1600} height={1000} alt={alt} className="only-dark" loading="lazy" decoding="async" />
        </Frame>
    );
}

/* The Klakix shot already carries its own browser window. */
export function KlakixShot({ alt }: { alt: string }) {
    return (
        <div className="frame">
            <img src="/media/work/klakix-site.webp" srcSet="/media/work/klakix-site-800.webp 800w, /media/work/klakix-site.webp 1154w" sizes="(min-width: 1024px) 560px, 92vw" width={1154} height={884} alt={alt} loading="lazy" decoding="async" />
        </div>
    );
}

export function CombupPhones({ alts, className = '' }: { alts: string[]; className?: string }) {
    return (
        <div className={`dots-bg flex items-end justify-center gap-3 overflow-hidden rounded-[14px] border border-line bg-raise px-4 pt-10 sm:gap-5 ${className}`}>
            {['f2-deneme', 'f1-sohbet', 'f3-urun'].map((f, i) => (
                <img
                    key={f}
                    src={`/media/work/combup-${f}.webp`}
                    srcSet={`/media/work/combup-${f}-360.webp 360w, /media/work/combup-${f}.webp 600w`}
                    width={600}
                    height={1195}
                    sizes="(min-width: 1024px) 160px, 28vw"
                    loading="lazy"
                    decoding="async"
                    alt={`Combup: ${alts[i]}`}
                    className={`phone ${i === 1 ? 'w-[33%]' : 'w-[27%]'}`}
                />
            ))}
        </div>
    );
}

export function ProofImage({ visual }: { visual: ProofVisual }) {
    const lang = useLang();
    const tr = lang === 'tr';
    if (visual === 'seo-clicks') return <div className="card p-6 sm:p-8"><SeoChart compact /></div>;
    if (visual === 'pinlyx') {
        return (
            <a href={LINKS.pinlyx} target="_blank" rel="noopener noreferrer" className="group block">
                <PinlyxShot alt={tr ? 'Pinlyx gelen kutusu: her kanaldan gelen konuşmalar tek listede' : 'Pinlyx inbox: conversations from every channel in one list'} />
            </a>
        );
    }
    if (visual === 'klakix') {
        return (
            <a href={LINKS.klakix} target="_blank" rel="noopener noreferrer" className="group block">
                <KlakixShot alt={tr ? 'Klakix ana sayfası: yapay zekâ ile video üret' : 'Klakix home page: create videos with AI'} />
            </a>
        );
    }
    const alts = tr ? ['Sanal deneme', 'Yapay zekâ stil asistanı sohbeti', 'Fiyat geçmişiyle ürün'] : ['Virtual try-on', 'AI stylist chat', 'Product with price history'];
    return (
        <a href={LINKS.combup} target="_blank" rel="noopener noreferrer" className="group block">
            <CombupPhones alts={alts} />
        </a>
    );
}

/* ------------------------------------------------------------------ FAQ */

export function FaqList({ items }: { items: { q: string; a: string }[] }) {
    return (
        <div className="border-t border-line">
            {items.map((f, i) => (
                <details key={f.q} className="qa border-b border-line" open={i === 0}>
                    <summary className="flex items-start justify-between gap-6 py-5 text-fg">
                        <h3 className="text-[17px] leading-snug font-semibold tracking-[-0.01em] sm:text-[18px]">{f.q}</h3>
                        <span className="plus mt-1.5" aria-hidden="true" />
                    </summary>
                    <p className="max-w-[68ch] pb-6 text-[15.5px] leading-relaxed">{f.a}</p>
                </details>
            ))}
        </div>
    );
}

/* ------------------------------------------------------------------ contact */

/* The closing band of every page: the ask, WhatsApp, email and the form.
   The form is plain HTML; src/client.ts loads the captcha when it nears the
   screen and sends it with fetch. */
export function Contact({ title, body, whatsappText, label }: { title?: string; body?: string; whatsappText?: string; label?: string }) {
    const t = useCopy();
    const c = t.contact;
    return (
        <section id="contact" className="sec relative overflow-clip border-t border-line">
            <GPat size={600} at={{ right: -250, top: -250 }} arc className="opacity-90 max-lg:hidden" />
            <div className="wrap reveal relative grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,520px)] lg:gap-20">
                <div className="lg:pt-2">
                    <Eyebrow>{label || t.cta.label}</Eyebrow>
                    <h2 className="h-sec mt-5 max-w-[16ch]">{title || t.cta.h2}</h2>
                    <p className="lead mt-6 max-w-[48ch]">{body || t.cta.body}</p>
                    <div className="mt-9 flex flex-wrap items-center gap-3">
                        <a href={whatsappUrl(whatsappText || t.hero.whatsappText)} target="_blank" rel="noopener noreferrer" className="btn btn-accent"><Chat />{c.whatsapp}</a>
                    </div>
                    <div className="mt-10 border-t border-line pt-6">
                        <p className="label">{c.or}</p>
                        <div className="mt-3 flex flex-wrap items-center gap-3">
                            <a href={`mailto:${LINKS.email}`} className="display text-[22px] tracking-[-0.02em] break-all hover:text-accent-ink sm:text-[26px]">{LINKS.email}</a>
                            <button type="button" data-copy={LINKS.email} data-done={c.copied} className="btn btn-sm">{c.copy}</button>
                        </div>
                    </div>
                </div>

                <form
                    data-contact
                    data-sending={c.sending}
                    data-sent={c.sent}
                    data-error={c.error}
                    data-verify={c.verify}
                    data-send={c.send}
                    className="card grid gap-4 p-6 sm:grid-cols-2 sm:p-8"
                >
                    <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
                        <label htmlFor="eg-company">Company</label>
                        <input id="eg-company" name="company" type="text" tabIndex={-1} autoComplete="off" defaultValue="" />
                    </div>
                    <label className="field">
                        <span>{c.name}</span>
                        <input name="name" required maxLength={200} autoComplete="name" />
                    </label>
                    <label className="field">
                        <span>{c.email}</span>
                        <input name="email" type="email" required autoComplete="email" />
                    </label>
                    <label className="field sm:col-span-2">
                        <span>{c.message}</span>
                        <textarea name="message" required maxLength={5000} rows={5} />
                    </label>
                    <div className="flex flex-col gap-4 sm:col-span-2">
                        <div data-turnstile className="min-h-[65px] empty:min-h-0" />
                        <div className="flex flex-wrap items-center gap-4">
                            <button type="submit" disabled className="btn btn-accent">{c.send}<Arrow /></button>
                            <span className="text-sm" role="status" data-status />
                        </div>
                    </div>
                </form>
            </div>
        </section>
    );
}
