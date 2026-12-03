import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Turnstile } from '@marsidev/react-turnstile';
import Halftone from './Halftone';
import { COPY, FEATURED_REPOS, LANG_COLOR, LINKS, REPOS, SEO_CLICKS, STACK, type Copy, type Lang } from './content';
import { api } from './services/api';

/* ------------------------------------------------------------------ icons */

const Arrow = ({ className = '' }: { className?: string }) => (
    <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.6" className={className} aria-hidden="true">
        <path d="M5 11 11 5M6 5h5v5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);
const Sun = () => (
    <svg viewBox="0 0 16 16" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <circle cx="8" cy="8" r="3" />
        <path d="M8 1.5v1.2M8 13.3v1.2M1.5 8h1.2M13.3 8h1.2M3.4 3.4l.85.85M11.75 11.75l.85.85M3.4 12.6l.85-.85M11.75 4.25l.85-.85" strokeLinecap="round" />
    </svg>
);
const Moon = () => (
    <svg viewBox="0 0 16 16" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <path d="M13.5 9.6A5.5 5.5 0 0 1 6.4 2.5a5.5 5.5 0 1 0 7.1 7.1Z" strokeLinejoin="round" />
    </svg>
);

/* ------------------------------------------------------------------ prefs */

function usePref<T extends string>(key: string, initial: () => T) {
    const [value, setValue] = useState<T>(() => {
        try { return (localStorage.getItem(key) as T) || initial(); } catch { return initial(); }
    });
    const set = (v: T) => {
        setValue(v);
        try { localStorage.setItem(key, v); } catch { /* private window */ }
    };
    return [value, set] as const;
}

const langFromPath = (pathname: string): Lang => (pathname === '/tr' || pathname.startsWith('/tr/') ? 'tr' : 'en');

/* ------------------------------------------------------------------ bits */

function Section({ id, label, children }: { id: string; label: string; children: ReactNode }) {
    return (
        <section id={id} className="reveal scroll-mt-24 border-t border-line pt-10 mt-20 sm:mt-28">
            <h2 className="label mb-8">{label}</h2>
            {children}
        </section>
    );
}

function ExtLink({ href, children, className = '' }: { href: string; children: ReactNode; className?: string }) {
    return (
        <a href={href} target="_blank" rel="noopener noreferrer" className={`group inline-flex items-center gap-1 ${className}`}>
            {children}
            <Arrow className="opacity-60 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100" />
        </a>
    );
}

function Clock({ label }: { label: string }) {
    const fmt = () => new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Istanbul', hour: '2-digit', minute: '2-digit' }).format(new Date());
    const [now, setNow] = useState(fmt);
    useEffect(() => {
        const id = setInterval(() => setNow(fmt()), 15000);
        return () => clearInterval(id);
    }, []);
    return <span>{label} {now}</span>;
}

/* The Güven Yazılım mark: a halftone G, drawn from the vector file with the
   page's accent as its colour, so it follows the theme. */
function Mark({ size = 20 }: { size?: number }) {
    return <span className="mark" style={{ width: size, height: size }} aria-hidden="true" />;
}

const whatsappUrl = (text: string) => `${LINKS.whatsapp}?text=${encodeURIComponent(text)}`;

/* ------------------------------------------------------------------ sections */

function Hero({ t }: { t: Copy }) {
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
                    <a href="#contact" className="btn">{t.hero.project}</a>
                </div>
            </div>
        </header>
    );
}

function Services({ t }: { t: Copy }) {
    const s = t.services;
    return (
        <Section id="services" label={s.label}>
            <div className="grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2">
                {s.items.map((it, i) => (
                    <article key={it.title} className="flex flex-col bg-bg p-5 sm:p-6">
                        <span className="mono text-xs text-accent">0{i + 1}</span>
                        <h3 className="mt-3 text-lg font-semibold tracking-[-0.02em] text-fg">{it.title}</h3>
                        <p className="mt-1.5 text-[15px] text-muted">{it.lead}</p>
                        <ul className="mt-4 space-y-2 text-[14px] leading-snug text-muted">
                            {it.points.map((p) => (
                                <li key={p} className="flex gap-2.5">
                                    <span className="mt-[0.55em] h-px w-2.5 shrink-0 bg-accent" aria-hidden="true" />
                                    <span>{p}</span>
                                </li>
                            ))}
                        </ul>
                        <div className="mt-auto pt-6">
                            {it.price ? (
                                <p className="mono text-sm text-fg">
                                    <span className="text-faint">{s.from}</span> {it.price}
                                    {it.monthly && <span className="text-faint"> {s.perMonth}</span>}
                                </p>
                            ) : (
                                <a href="#contact" className="link mono text-sm">{s.quote} →</a>
                            )}
                        </div>
                    </article>
                ))}
            </div>
            <p className="mt-4 text-sm text-faint">{s.note}</p>
        </Section>
    );
}

function SeoChart({ t, lang }: { t: Copy; lang: Lang }) {
    const w = t.work.seo;
    const max = Math.max(...SEO_CLICKS.map((d) => d.value));
    const nf = new Intl.NumberFormat(lang === 'tr' ? 'tr-TR' : 'en-US');
    const label = SEO_CLICKS.map((d, i) => `${w.months[i]} ${nf.format(d.value)}`).join(', ');
    return (
        <article>
            <h3 className="text-xl font-semibold tracking-[-0.02em] text-fg sm:text-2xl">{w.title}</h3>
            <p className="mt-3 max-w-[60ch] text-muted">{w.body}</p>
            <div className="mt-7 rounded-xl border border-line px-5 py-5 sm:px-6">
                <p className="mono mb-4 text-xs text-faint">{w.unit}</p>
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
            </div>
        </article>
    );
}

function Proof({ t, lang }: { t: Copy; lang: Lang }) {
    const w = t.work;
    const p = w.pinlyx;
    const c = w.combup;
    const k = w.klakix;
    return (
        <Section id="work" label={w.label}>
            <SeoChart t={t} lang={lang} />

            <article className="mt-14">
                <h3 className="text-xl font-semibold tracking-[-0.02em] text-fg sm:text-2xl">{w.ads.title}</h3>
                <p className="mt-3 max-w-[60ch] text-muted">{w.ads.body}</p>
            </article>

            <h3 className="mt-20 text-xl font-semibold tracking-[-0.02em] text-fg sm:text-2xl">{w.productsLabel}</h3>
            <p className="mt-2 text-muted">{w.productsBody}</p>

            {/* Pinlyx */}
            <article className="mt-10">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <h4 className="text-2xl font-semibold tracking-[-0.02em] text-fg">Pinlyx</h4>
                    <span className="mono text-xs text-faint">{p.meta}</span>
                </div>
                <p className="mono mt-1 text-xs text-accent">{p.proves}</p>
                <p className="mt-3 text-muted">{p.desc}</p>

                <a href={LINKS.pinlyx} target="_blank" rel="noopener noreferrer" className="shot group mt-6 block">
                    <img src="/media/work/pinlyx-inbox-light.webp" width={1600} height={1000} alt="Pinlyx inbox: conversations from every channel in one list" className="only-light" loading="lazy" />
                    <img src="/media/work/pinlyx-inbox-dark.webp" width={1600} height={1000} alt="Pinlyx inbox: conversations from every channel in one list" className="only-dark" loading="lazy" />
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

            {/* Combup */}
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
                            alt={['Virtual try-on', 'AI stylist chat', 'Product with price history'][i]}
                            className={`phone ${i === 1 ? 'w-[34%] sm:w-[30%]' : 'w-[28%] sm:w-[25%]'}`}
                        />
                    ))}
                </a>
                <ExtLink href={LINKS.combup} className="link mt-5 text-sm">{w.visit} combup.com</ExtLink>
            </article>

            {/* Klakix */}
            <article className="mt-16">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <h4 className="text-2xl font-semibold tracking-[-0.02em] text-fg">Klakix</h4>
                    <span className="mono text-xs text-faint">{k.meta}</span>
                </div>
                <p className="mono mt-1 text-xs text-accent">{k.proves}</p>
                <p className="mt-3 text-muted">{k.desc}</p>

                <a href={LINKS.klakix} target="_blank" rel="noopener noreferrer" className="shot group mt-6 block">
                    <img src="/media/work/klakix-site.webp" width={1154} height={884} alt={k.alt} loading="lazy" />
                </a>
                <ExtLink href={LINKS.klakix} className="link mt-5 text-sm">{w.visit} klakix.com</ExtLink>
            </article>
        </Section>
    );
}

function Process({ t }: { t: Copy }) {
    return (
        <Section id="process" label={t.process.label}>
            <ol className="grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2">
                {t.process.steps.map((s, i) => (
                    <li key={s.title} className="bg-bg p-5 sm:p-6">
                        <span className="mono text-xs text-accent">0{i + 1}</span>
                        <h3 className="mt-3 font-semibold tracking-[-0.01em] text-fg">{s.title}</h3>
                        <p className="mt-1.5 text-[15px] text-muted">{s.text}</p>
                    </li>
                ))}
            </ol>
        </Section>
    );
}

function Faq({ t }: { t: Copy }) {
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

function About({ t, lang }: { t: Copy; lang: Lang }) {
    const rows = [...t.exp.items, { ...t.exp.edu, text: '' }];
    return (
        <Section id="about" label={t.exp.label}>
            <p className="text-fg">{t.exp.intro}</p>
            <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-3">
                <p className="text-muted">{t.exp.open}</p>
                <a href={LINKS.cv} target="_blank" rel="noopener" className="btn">{t.exp.cv} <span className="text-faint">PDF</span></a>
            </div>

            <ol className="mt-10 space-y-6">
                {rows.map((e) => (
                    <li key={e.role + e.years} className="grid gap-1 sm:grid-cols-[9.5rem_1fr] sm:gap-6">
                        <span className="mono pt-0.5 text-xs text-faint">{e.years}</span>
                        <div>
                            <p className="text-fg">
                                <span className="font-medium">{e.role}</span>
                                {e.org && <span className="text-muted"> · {e.org}</span>}
                            </p>
                            {e.text && <p className="mt-1 text-[15px] text-muted">{e.text}</p>}
                        </div>
                    </li>
                ))}
            </ol>

            <h3 id="open-source" className="label mt-14 mb-4 scroll-mt-24">{t.oss.label}</h3>
            <ul className="-mx-3">
                {REPOS.slice(0, FEATURED_REPOS).map((r) => (
                    <li key={r.name}>
                        <a href={r.href} target="_blank" rel="noopener noreferrer" className="row group grid grid-cols-[1fr_auto] items-start gap-x-6 rounded-lg px-3 py-3">
                            <div className="min-w-0">
                                <div className="flex items-center gap-2 text-fg">
                                    <span className="mono truncate text-[14px] font-medium">{r.name}</span>
                                    <Arrow className="shrink-0 text-faint opacity-0 transition-all duration-200 group-hover:opacity-100 group-hover:text-accent" />
                                </div>
                                <p className="mt-1 text-[15px] text-muted">{r.desc[lang]}</p>
                            </div>
                            <span className="mono mt-0.5 flex items-center gap-1.5 text-xs text-faint">
                                <span className="h-2 w-2 rounded-full" style={{ background: LANG_COLOR[r.lang] }} />
                                {r.lang}
                            </span>
                        </a>
                    </li>
                ))}
            </ul>
            <ExtLink href={LINKS.github} className="link mt-3 text-sm">{t.oss.more}</ExtLink>

            <h3 className="label mt-14 mb-5">{t.exp.stack}</h3>
            <dl className="space-y-3">
                {STACK.map((s) => (
                    <div key={s.group.en} className="grid gap-1 sm:grid-cols-[9.5rem_1fr] sm:gap-6">
                        <dt className="mono text-xs text-faint pt-1">{s.group[lang]}</dt>
                        <dd className="text-[15px] text-muted">{s.items}</dd>
                    </div>
                ))}
            </dl>
        </Section>
    );
}

function Contact({ t, theme }: { t: Copy; theme: 'light' | 'dark' }) {
    const [copied, setCopied] = useState(false);
    const [token, setToken] = useState('');
    const [siteKey, setSiteKey] = useState('');
    const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
    const [startedAt] = useState(() => Date.now());
    const formRef = useRef<HTMLFormElement>(null);

    useEffect(() => {
        let gone = false;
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
                startedAt,
                token,
            });
            setStatus('sent');
            formRef.current?.reset();
        } catch {
            setStatus('error');
        }
    };

    return (
        <Section id="contact" label={t.contact.label}>
            <h3 className="text-3xl font-semibold tracking-[-0.03em] text-fg sm:text-4xl">{t.contact.title}</h3>
            <p className="mt-4 max-w-[56ch] text-muted">{t.contact.body}</p>

            <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-3">
                <a href={whatsappUrl(t.hero.whatsappText)} target="_blank" rel="noopener noreferrer" className="btn btn-solid">{t.contact.whatsapp}</a>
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

/* ------------------------------------------------------------------ app */

export default function App() {
    /* The edition is the address: / is English, /tr is Turkish. No guessing from
       the browser's language, so a crawler sees both editions where they live. */
    const lang = langFromPath(window.location.pathname);
    const [theme, setTheme] = usePref<'light' | 'dark'>('eg:theme', () => (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'));
    const t = COPY[lang];
    const navRef = useRef<HTMLElement>(null);

    useEffect(() => {
        const on = () => navRef.current?.classList.toggle('scrolled', window.scrollY > 8);
        on();
        window.addEventListener('scroll', on, { passive: true });
        return () => window.removeEventListener('scroll', on);
    }, []);

    useEffect(() => {
        const root = document.documentElement;
        root.classList.toggle('dark', theme === 'dark');
        root.lang = lang;
        document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#0b0b0c' : '#fbfbfa');
        document.title = COPY[lang].meta.title;
        document.querySelector('meta[name="description"]')?.setAttribute('content', COPY[lang].meta.description);
    }, [theme, lang]);

    /* sections fade in once as they enter, nothing more */
    useEffect(() => {
        /* Only what starts below the fold is held back. Anything already on
           screen (a tall window, a print, a crawler's snapshot) is never hidden. */
        const io = new IntersectionObserver((entries) => {
            entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.remove('pending'); io.unobserve(e.target); } });
        }, { rootMargin: '0px 0px -8% 0px' });
        document.querySelectorAll('.reveal').forEach((el) => {
            if (el.getBoundingClientRect().top > window.innerHeight) { el.classList.add('pending'); io.observe(el); }
        });
        return () => io.disconnect();
    }, []);

    return (
        <div className="min-h-screen bg-bg text-muted antialiased">
            <nav ref={navRef} className="sticky top-0 z-20 border-b border-transparent bg-bg/80 backdrop-blur-md transition-colors">
                <div className="mx-auto flex h-14 max-w-[720px] items-center justify-between px-6">
                    <a href="#" className="flex items-center gap-2.5 text-[14px] font-medium text-fg">
                        <Mark size={22} />
                        Güven Yazılım
                    </a>
                    <div className="flex items-center gap-1 text-[13px]">
                        <div className="hidden items-center md:flex">
                            <a href="#services" className="navlink">{t.nav.services}</a>
                            <a href="#work" className="navlink">{t.nav.work}</a>
                            <a href="#process" className="navlink">{t.nav.process}</a>
                            <a href="#about" className="navlink">{t.nav.about}</a>
                            <a href="#contact" className="navlink">{t.nav.contact}</a>
                        </div>
                        <span className="mx-2 hidden h-4 w-px bg-line md:block" />
                        <a
                            href={lang === 'en' ? '/tr' : '/'}
                            hrefLang={lang === 'en' ? 'tr' : 'en'}
                            onClick={(e) => {
                                /* Keep the reader on the same section when they switch. */
                                e.preventDefault();
                                window.location.assign((lang === 'en' ? '/tr' : '/') + window.location.hash);
                            }}
                            className="navlink mono uppercase"
                            aria-label={lang === 'en' ? 'Türkçe' : 'English'}
                        >
                            {lang === 'en' ? 'TR' : 'EN'}
                        </a>
                        <button type="button" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} className="navlink" aria-label="Theme">
                            {theme === 'dark' ? <Sun /> : <Moon />}
                        </button>
                    </div>
                </div>
            </nav>

            <main className="mx-auto max-w-[720px] overflow-x-clip px-6 pb-24">
                <Hero t={t} />
                <Services t={t} />
                <Proof t={t} lang={lang} />
                <Process t={t} />
                <Faq t={t} />
                <About t={t} lang={lang} />
                <Contact t={t} theme={theme} />
            </main>

            <footer className="border-t border-line">
                <div className="mono mx-auto flex max-w-[720px] flex-wrap items-center justify-between gap-3 px-6 py-8 text-xs text-faint">
                    <span>© {new Date().getFullYear()} {t.footer.rights}</span>
                    <span className="flex items-center gap-4">
                        <Clock label={t.footer.local} />
                        <a href={LINKS.github} target="_blank" rel="noopener noreferrer" className="hover:text-fg">GitHub</a>
                        <a href={LINKS.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-fg">LinkedIn</a>
                        <a href={LINKS.x} target="_blank" rel="noopener noreferrer" className="hover:text-fg">X</a>
                    </span>
                </div>
            </footer>
        </div>
    );
}
