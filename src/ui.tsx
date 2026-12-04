/* Shared UI pieces and the contexts they read. Not a fast-refresh boundary on
   purpose: it exports contexts and helpers next to small components. */
/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import { Turnstile } from '@marsidev/react-turnstile';
import { COPY, LINKS, SEO_CLICKS, type Copy } from './content';
import { formatPrice } from './site/services';
import type { Lang, Package, ProofVisual } from './site/types';
import { api } from './services/api';

/* ------------------------------------------------------------------ context */

export type Theme = 'light' | 'dark';
export const ThemeCtx = createContext<Theme>('light');
export const LangCtx = createContext<Lang>('en');
export const useLang = () => useContext(LangCtx);
export const useCopy = (): Copy => COPY[useContext(LangCtx)];

/* ------------------------------------------------------------------ icons */

export const Arrow = ({ className = '' }: { className?: string }) => (
    <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.6" className={className} aria-hidden="true">
        <path d="M5 11 11 5M6 5h5v5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);
export const Sun = ({ className = '' }: { className?: string }) => (
    <svg viewBox="0 0 16 16" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.5" className={className} aria-hidden="true">
        <circle cx="8" cy="8" r="3" />
        <path d="M8 1.5v1.2M8 13.3v1.2M1.5 8h1.2M13.3 8h1.2M3.4 3.4l.85.85M11.75 11.75l.85.85M3.4 12.6l.85-.85M11.75 4.25l.85-.85" strokeLinecap="round" />
    </svg>
);
export const Moon = ({ className = '' }: { className?: string }) => (
    <svg viewBox="0 0 16 16" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.5" className={className} aria-hidden="true">
        <path d="M13.5 9.6A5.5 5.5 0 0 1 6.4 2.5a5.5 5.5 0 1 0 7.1 7.1Z" strokeLinejoin="round" />
    </svg>
);

/* The Güven Yazılım mark: a halftone G, drawn from the vector file with the
   page's accent as its colour, so it follows the theme. */
export function Mark({ size = 20 }: { size?: number }) {
    return <span className="mark" style={{ width: size, height: size }} aria-hidden="true" />;
}

export const whatsappUrl = (text: string) => `${LINKS.whatsapp}?text=${encodeURIComponent(text)}`;

/* ------------------------------------------------------------------ bits */

/* Home-page section: a small mono label as its heading. */
export function Section({ id, label, children }: { id: string; label: string; children: ReactNode }) {
    return (
        <section id={id} className="reveal scroll-mt-24 border-t border-line pt-10 mt-20 sm:mt-28">
            <h2 className="label mb-8">{label}</h2>
            {children}
        </section>
    );
}

/* Content-page section: a real, descriptive H2. */
export function Part({ id, title, children, className = '' }: { id?: string; title: string; children: ReactNode; className?: string }) {
    return (
        <section id={id} className={`reveal scroll-mt-24 border-t border-line pt-10 mt-16 sm:mt-20 ${className}`}>
            <h2 className="mb-6 text-2xl font-semibold tracking-[-0.025em] text-fg sm:text-[28px] sm:leading-tight">{title}</h2>
            {children}
        </section>
    );
}

export function Bullets({ items, className = '' }: { items: string[]; className?: string }) {
    return (
        <ul className={`space-y-2.5 text-[15px] leading-relaxed text-muted ${className}`}>
            {items.map((p) => (
                <li key={p} className="flex gap-3">
                    <span className="mt-[0.7em] h-px w-2.5 shrink-0 bg-accent" aria-hidden="true" />
                    <span>{p}</span>
                </li>
            ))}
        </ul>
    );
}

export function ExtLink({ href, children, className = '' }: { href: string; children: ReactNode; className?: string }) {
    return (
        <a href={href} target="_blank" rel="noopener noreferrer" className={`group inline-flex items-center gap-1 ${className}`}>
            {children}
            <Arrow className="opacity-60 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100" />
        </a>
    );
}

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

/* ------------------------------------------------------------------ proof */

export function SeoChart() {
    const t = useCopy();
    const lang = useLang();
    const w = t.work.seo;
    const max = Math.max(...SEO_CLICKS.map((d) => d.value));
    const nf = new Intl.NumberFormat(lang === 'tr' ? 'tr-TR' : 'en-US');
    const label = SEO_CLICKS.map((d, i) => `${w.months[i]} ${nf.format(d.value)}`).join(', ');
    return (
        <figure className="rounded-xl border border-line px-5 py-5 sm:px-6">
            <figcaption className="mono mb-4 text-xs text-faint">{w.unit}</figcaption>
            <ul role="img" aria-label={`${w.unit}: ${label}`} className="space-y-3">
                {SEO_CLICKS.map((d, i) => (
                    <li key={d.key} className="grid grid-cols-[2.25rem_1fr_3.75rem] items-center gap-3 sm:grid-cols-[2.75rem_1fr_4rem]">
                        <span className="mono text-xs text-faint">{w.months[i]}</span>
                        <span className="block h-2.5 rounded-[3px] bg-line">
                            <span
                                className="block h-full rounded-[3px] bg-accent"
                                style={{ width: `${Math.max((d.value / max) * 100, 2)}%`, opacity: 0.45 + 0.55 * (i / (SEO_CLICKS.length - 1)) }}
                            />
                        </span>
                        <span className="mono text-right text-sm text-fg">{nf.format(d.value)}</span>
                    </li>
                ))}
            </ul>
            <p className="mono mt-5 text-[11px] text-faint">{w.source}</p>
        </figure>
    );
}

export function ProofImage({ visual }: { visual: ProofVisual }) {
    const lang = useLang();
    const tr = lang === 'tr';
    if (visual === 'seo-clicks') return <SeoChart />;
    if (visual === 'pinlyx') {
        const alt = tr ? 'Pinlyx gelen kutusu: her kanaldan gelen konuşmalar tek listede' : 'Pinlyx inbox: conversations from every channel in one list';
        return (
            <a href={LINKS.pinlyx} target="_blank" rel="noopener noreferrer" className="shot block">
                <img src="/media/work/pinlyx-inbox-light.webp" width={1600} height={1000} alt={alt} className="only-light" loading="lazy" decoding="async" />
                <img src="/media/work/pinlyx-inbox-dark.webp" width={1600} height={1000} alt={alt} className="only-dark" loading="lazy" decoding="async" />
            </a>
        );
    }
    if (visual === 'klakix') {
        return (
            <a href={LINKS.klakix} target="_blank" rel="noopener noreferrer" className="shot block">
                <img
                    src="/media/work/klakix-site.webp"
                    width={1154}
                    height={884}
                    alt={tr ? 'Klakix ana sayfası: yapay zekâ ile video üret' : 'Klakix home page: create videos with AI'}
                    loading="lazy"
                    decoding="async"
                />
            </a>
        );
    }
    const alts = tr ? ['Sanal deneme', 'Yapay zekâ stil asistanı sohbeti', 'Fiyat geçmişiyle ürün'] : ['Virtual try-on', 'AI stylist chat', 'Product with price history'];
    return (
        <a href={LINKS.combup} target="_blank" rel="noopener noreferrer" className="phones flex items-end justify-center gap-3 rounded-2xl border border-line px-4 pt-8 sm:gap-5">
            {['f2-deneme', 'f1-sohbet', 'f3-urun'].map((f, i) => (
                <img
                    key={f}
                    src={`/media/work/combup-${f}.webp`}
                    width={600}
                    height={1195}
                    loading="lazy"
                    decoding="async"
                    alt={`Combup: ${alts[i]}`}
                    className={`phone ${i === 1 ? 'w-[34%] sm:w-[30%]' : 'w-[28%] sm:w-[25%]'}`}
                />
            ))}
        </a>
    );
}

/* ------------------------------------------------------------------ contact */

export function Contact({ title, body, whatsappText, label }: { title?: string; body?: string; whatsappText?: string; label?: string }) {
    const t = useCopy();
    const theme = useContext(ThemeCtx);
    const [copied, setCopied] = useState(false);
    const [token, setToken] = useState('');
    const [siteKey, setSiteKey] = useState('');
    const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
    /* When the form appeared, for the server's too-fast-to-be-human check. Set
       after mount: the server render has no clock worth sending. */
    const startedAt = useRef(0);
    const formRef = useRef<HTMLFormElement>(null);

    useEffect(() => {
        let gone = false;
        startedAt.current = Date.now();
        fetch('/api/config')
            .then((r) => (r.ok ? r.json() : null))
            .then((cfg) => { if (!gone && cfg?.turnstileSiteKey) setSiteKey(cfg.turnstileSiteKey); })
            .catch(() => {});
        return () => { gone = true; };
    }, []);

    const copy = async () => {
        try { await navigator.clipboard.writeText(LINKS.email); setCopied(true); setTimeout(() => setCopied(false), 1600); } catch { /* ignore */ }
    };

    const submit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (!token || status === 'sending') return;
        const f = new FormData(e.currentTarget);
        setStatus('sending');
        try {
            await api.contact.send({
                name: String(f.get('name') || ''),
                email: String(f.get('email') || ''),
                message: String(f.get('message') || ''),
                company: String(f.get('company') || ''),
                startedAt: startedAt.current,
                token,
            });
            setStatus('sent');
            formRef.current?.reset();
        } catch {
            setStatus('error');
        }
    };

    return (
        <Section id="contact" label={label || t.contact.label}>
            <h3 className="text-3xl font-semibold tracking-[-0.03em] text-fg sm:text-4xl">{title || t.contact.title}</h3>
            <p className="mt-4 max-w-[56ch] text-muted">{body || t.contact.body}</p>

            <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-3">
                <a href={whatsappUrl(whatsappText || t.hero.whatsappText)} target="_blank" rel="noopener noreferrer" className="btn btn-solid">{t.contact.whatsapp}</a>
                <span className="text-sm text-faint">{t.contact.or}</span>
                <a href={`mailto:${LINKS.email}`} className="text-lg font-medium tracking-[-0.01em] text-fg underline decoration-line decoration-1 underline-offset-[6px] transition-colors hover:decoration-accent sm:text-xl">{LINKS.email}</a>
                <button type="button" onClick={copy} className="btn !py-1 !text-xs">{copied ? t.contact.copied : t.contact.copy}</button>
            </div>

            <form ref={formRef} onSubmit={submit} className="mt-12 grid gap-4 sm:grid-cols-2">
                <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
                    <label htmlFor="eg-company">Company</label>
                    <input id="eg-company" name="company" type="text" tabIndex={-1} autoComplete="off" defaultValue="" />
                </div>
                <label className="field">
                    <span>{t.contact.name}</span>
                    <input name="name" required maxLength={200} autoComplete="name" />
                </label>
                <label className="field">
                    <span>{t.contact.email}</span>
                    <input name="email" type="email" required autoComplete="email" />
                </label>
                <label className="field sm:col-span-2">
                    <span>{t.contact.message}</span>
                    <textarea name="message" required maxLength={5000} rows={5} />
                </label>
                <div className="sm:col-span-2 flex flex-col gap-4">
                    {siteKey && (
                        <Turnstile
                            key={theme}
                            siteKey={siteKey}
                            onSuccess={setToken}
                            onExpire={() => setToken('')}
                            onError={() => setToken('')}
                            options={{ theme, size: 'flexible' }}
                        />
                    )}
                    <div className="flex flex-wrap items-center gap-4">
                        <button type="submit" disabled={!token || status === 'sending'} className="btn btn-solid disabled:cursor-not-allowed disabled:opacity-50">
                            {status === 'sending' ? t.contact.sending : t.contact.send}
                        </button>
                        <span className="text-sm text-muted" role="status">
                            {status === 'sent' ? t.contact.sent : status === 'error' ? t.contact.error : !token && siteKey ? t.contact.verify : ''}
                        </span>
                    </div>
                </div>
            </form>
        </Section>
    );
}
