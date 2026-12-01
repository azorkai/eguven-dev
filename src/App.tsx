import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Turnstile } from '@marsidev/react-turnstile';
import Halftone from './Halftone';
import { COPY, LANG_COLOR, LINKS, REPOS, STACK, type Copy, type Lang } from './content';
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

/* ------------------------------------------------------------------ sections */

function Hero({ t }: { t: Copy }) {
    return (
        <header className="relative pt-16 sm:pt-24">
            <Halftone className="pointer-events-none absolute -right-24 -top-6 h-[340px] w-[520px] opacity-90 max-sm:-right-40 max-sm:h-[260px] max-sm:w-[380px] max-sm:opacity-50" />
            <div className="relative">
                <p className="label mb-6 flex items-center gap-2">
                    <span className="relative flex h-2 w-2">
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60 motion-reduce:hidden" />
                        <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
                    </span>
                    {t.hero.open}
                </p>
                <h1 className="text-[44px] leading-[1.05] font-semibold tracking-[-0.035em] text-fg sm:text-6xl">Emirhan Güven</h1>
                <p className="mt-3 text-lg text-muted">{t.hero.role}</p>
                <p className="mt-10 max-w-[34ch] text-2xl leading-snug tracking-[-0.015em] text-fg sm:text-[28px]">{t.hero.lead}</p>
                <p className="mt-5 max-w-[60ch] text-muted">{t.hero.body}</p>
                <div className="mt-8 flex flex-wrap items-center gap-2">
                    <a href={`mailto:${LINKS.email}`} className="btn btn-solid">{LINKS.email}</a>
                    <a href={LINKS.cv} target="_blank" rel="noopener" className="btn">{t.hero.cv} <span className="text-faint">PDF</span></a>
                    <ExtLink href={LINKS.github} className="btn">GitHub</ExtLink>
                    <ExtLink href={LINKS.linkedin} className="btn">LinkedIn</ExtLink>
                </div>
            </div>
        </header>
    );
}

function Work({ t }: { t: Copy }) {
    const p = t.work.pinlyx;
    const c = t.work.combup;
    return (
        <Section id="work" label={t.work.label}>
            {/* Pinlyx */}
            <article>
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <h3 className="text-2xl font-semibold tracking-[-0.02em] text-fg">Pinlyx</h3>
                    <span className="mono text-xs text-faint">{p.meta}</span>
                </div>
                <p className="mt-3 text-muted">{p.desc}</p>

                <a href={LINKS.pinlyx} target="_blank" rel="noopener noreferrer" className="shot group mt-7 block">
                    <img src="/media/work/pinlyx-inbox-light.webp" width={1600} height={1000} alt="Pinlyx inbox: conversations from every channel in one list" className="only-light" loading="lazy" />
                    <img src="/media/work/pinlyx-inbox-dark.webp" width={1600} height={1000} alt="Pinlyx inbox: conversations from every channel in one list" className="only-dark" loading="lazy" />
                </a>

                <dl className="mt-7 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-3">
                    {p.stats.map(([k, v]) => (
                        <div key={k} className="bg-bg px-5 py-4">
                            <dt className="text-lg font-semibold tracking-[-0.02em] text-fg">{k}</dt>
                            <dd className="mt-0.5 text-sm text-muted">{v}</dd>
                        </div>
                    ))}
                </dl>

                <p className="mt-6 text-muted">{p.built}</p>

                <div className="mt-6 divide-y divide-line rounded-xl border border-line">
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

                <ExtLink href={LINKS.pinlyx} className="link mt-5 text-sm">{t.work.visit} pinlyx.com</ExtLink>
            </article>

            {/* Combup */}
            <article className="mt-20">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <h3 className="text-2xl font-semibold tracking-[-0.02em] text-fg">Combup</h3>
                    <span className="mono text-xs text-faint">{c.meta}</span>
                </div>
                <p className="mt-3 text-muted">{c.desc}</p>

                <a href={LINKS.combup} target="_blank" rel="noopener noreferrer" className="phones mt-7 flex items-end justify-center gap-3 rounded-2xl border border-line px-4 pt-8 sm:gap-5">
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

                <p className="mt-6 text-muted">{c.built}</p>
                <ExtLink href={LINKS.combup} className="link mt-5 text-sm">{t.work.visit} combup.com</ExtLink>
            </article>
        </Section>
    );
}

function OpenSource({ t, lang }: { t: Copy; lang: Lang }) {
    return (
        <Section id="open-source" label={t.oss.label}>
            <ul className="-mx-3">
                {REPOS.map((r) => (
                    <li key={r.name}>
                        <a href={r.href} target="_blank" rel="noopener noreferrer" className="row group grid grid-cols-[1fr_auto] items-start gap-x-6 rounded-lg px-3 py-3.5">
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
            <ExtLink href={LINKS.github} className="link mt-4 text-sm">{t.oss.more}</ExtLink>
        </Section>
    );
}

function Experience({ t, lang }: { t: Copy; lang: Lang }) {
    const rows = [...t.exp.items, { ...t.exp.edu, text: '' }];
    return (
        <Section id="experience" label={t.exp.label}>
            <ol className="space-y-7">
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

            <h3 className="label mt-16 mb-6">{t.exp.stack}</h3>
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

            <div className="mt-8 flex flex-wrap items-center gap-3">
                <a href={`mailto:${LINKS.email}`} className="text-xl font-medium tracking-[-0.01em] text-fg underline decoration-line decoration-1 underline-offset-[6px] transition-colors hover:decoration-accent sm:text-2xl">{LINKS.email}</a>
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
    const [lang, setLang] = usePref<Lang>('eg:lang', () => (navigator.language?.toLowerCase().startsWith('tr') ? 'tr' : 'en'));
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
        document.title = 'Emirhan Güven · Full Stack Developer';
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
                    <a href="#" className="mono flex items-center gap-2 text-[13px] text-fg">
                        <span className="h-2 w-2 rounded-[2px] bg-accent" />
                        eguven.dev
                    </a>
                    <div className="flex items-center gap-1 text-[13px]">
                        <div className="hidden items-center sm:flex">
                            <a href="#work" className="navlink">{t.nav.work}</a>
                            <a href="#open-source" className="navlink">{t.nav.oss}</a>
                            <a href="#experience" className="navlink">{t.nav.experience}</a>
                            <a href="#contact" className="navlink">{t.nav.contact}</a>
                        </div>
                        <span className="mx-2 hidden h-4 w-px bg-line sm:block" />
                        <button type="button" onClick={() => setLang(lang === 'en' ? 'tr' : 'en')} className="navlink mono uppercase" aria-label="Language">
                            {lang === 'en' ? 'TR' : 'EN'}
                        </button>
                        <button type="button" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} className="navlink" aria-label="Theme">
                            {theme === 'dark' ? <Sun /> : <Moon />}
                        </button>
                    </div>
                </div>
            </nav>

            <main className="mx-auto max-w-[720px] overflow-x-clip px-6 pb-24">
                <Hero t={t} />
                <Work t={t} />
                <OpenSource t={t} lang={lang} />
                <Experience t={t} lang={lang} />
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
