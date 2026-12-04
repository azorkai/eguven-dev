import { useEffect, useRef, useSyncExternalStore } from 'react';
import { LINKS } from './content';
import Home from './pages/Home';
import ServicePage from './pages/ServicePage';
import { CvPage, NotFound, ServicesIndex } from './pages/Other';
import { pathFor, resolve, sibling, type Route } from './site/routes';
import { SERVICE_LIST } from './site/services';
import { LangCtx, Mark, Moon, Sun, ThemeCtx, useCopy, type Theme } from './ui';

/* ------------------------------------------------------------------ chrome */

const istanbulTime = () =>
    new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Istanbul', hour: '2-digit', minute: '2-digit' }).format(new Date());
const tick = (notify: () => void) => { const id = setInterval(notify, 15000); return () => clearInterval(id); };

/* The theme lives on <html> (set before paint by the inline script in
   index.html). React only mirrors it; the server always says "light". */
const readTheme = (): Theme => (document.documentElement.classList.contains('dark') ? 'dark' : 'light');
const watchTheme = (notify: () => void) => {
    const mo = new MutationObserver(notify);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    return () => mo.disconnect();
};

function Clock({ label }: { label: string }) {
    /* Empty on the server and the first client render, so hydration matches;
       the time appears a moment later. */
    const now = useSyncExternalStore(tick, istanbulTime, () => '');
    return <span>{label} {now}</span>;
}

function Nav({ route, onTheme }: { route: Route; onTheme: () => void }) {
    const t = useCopy();
    const navRef = useRef<HTMLElement>(null);
    const lang = route.lang;
    const home = pathFor({ kind: 'home', lang });
    const onHome = route.kind === 'home';
    const other = route.kind === 'notfound' ? { kind: 'home' as const, lang: lang === 'en' ? 'tr' as const : 'en' as const } : sibling(route);

    useEffect(() => {
        const on = () => navRef.current?.classList.toggle('scrolled', window.scrollY > 8);
        on();
        window.addEventListener('scroll', on, { passive: true });
        return () => window.removeEventListener('scroll', on);
    }, []);

    return (
        <nav ref={navRef} className="sticky top-0 z-20 border-b border-transparent bg-bg/80 backdrop-blur-md transition-colors">
            <div className="mx-auto flex h-14 max-w-[720px] items-center justify-between px-6">
                <a href={home} className="flex shrink-0 items-center gap-2.5 whitespace-nowrap text-[14px] font-medium text-fg">
                    <Mark size={22} />
                    Güven Yazılım
                </a>
                <div className="flex items-center gap-0.5 text-[13px]">
                    <a href={pathFor({ kind: 'services', lang })} className="navlink" aria-current={route.kind === 'services' ? 'page' : undefined}>{t.nav.services}</a>
                    <a href={onHome ? '#work' : `${home}#work`} className="navlink max-md:hidden">{t.nav.work}</a>
                    <a href={pathFor({ kind: 'cv', lang })} className="navlink" aria-current={route.kind === 'cv' ? 'page' : undefined}>{t.nav.cv}</a>
                    <a href="#contact" className="navlink max-sm:hidden">{t.nav.contact}</a>
                    <span className="mx-1.5 h-4 w-px bg-line" />
                    <a
                        href={pathFor(other)}
                        hrefLang={other.lang}
                        onClick={(e) => {
                            /* Keep the reader on the same section when they switch. */
                            e.preventDefault();
                            window.location.assign(pathFor(other) + window.location.hash);
                        }}
                        className="navlink mono uppercase"
                        aria-label={lang === 'en' ? 'Türkçe' : 'English'}
                    >
                        {lang === 'en' ? 'TR' : 'EN'}
                    </a>
                    <button type="button" onClick={onTheme} className="navlink" aria-label="Theme">
                        <Sun className="only-dark" />
                        <Moon className="only-light" />
                    </button>
                </div>
            </div>
        </nav>
    );
}

function Footer({ route }: { route: Route }) {
    const t = useCopy();
    const lang = route.lang;
    return (
        <footer className="border-t border-line">
            <div className="mx-auto max-w-[720px] px-6 pt-10">
                <p className="label mb-4">{t.nav.services}</p>
                <ul className="grid gap-x-6 gap-y-2 text-sm sm:grid-cols-2">
                    {SERVICE_LIST.map((s) => (
                        <li key={s.id}><a href={pathFor({ kind: 'service', lang, id: s.id })} className="text-muted hover:text-fg">{s[lang].name}</a></li>
                    ))}
                    <li><a href={pathFor({ kind: 'cv', lang })} className="text-muted hover:text-fg">{t.nav.cv}</a></li>
                </ul>
            </div>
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
    );
}

function Page({ route }: { route: Route }) {
    switch (route.kind) {
        case 'home': return <Home />;
        case 'services': return <ServicesIndex />;
        case 'service': return <ServicePage id={route.id} />;
        case 'cv': return <CvPage />;
        case 'notfound': return <NotFound />;
    }
}

/* ------------------------------------------------------------------ app */

/* `path` comes from the server when rendering and from location.pathname when
   hydrating: the same input on both sides, so the markup matches. */
export default function App({ path }: { path: string }) {
    const route = resolve(path);
    /* The real theme is already on <html> (inline script in index.html). React
       starts from "light" on both sides and reads the class after hydration;
       the icon is chosen by CSS, so nothing visible depends on this state. */
    const theme = useSyncExternalStore(watchTheme, readTheme, () => 'light' as Theme);

    const toggle = () => {
        const next: Theme = document.documentElement.classList.contains('dark') ? 'light' : 'dark';
        const root = document.documentElement;
        root.classList.toggle('dark', next === 'dark');
        root.style.backgroundColor = next === 'dark' ? '#0b0b0c' : '#fbfbfa';
        document.querySelector('meta[name="theme-color"]')?.setAttribute('content', next === 'dark' ? '#0b0b0c' : '#fbfbfa');
        try { localStorage.setItem('eg:theme', next); } catch { /* private window */ }
    };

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
        <LangCtx.Provider value={route.lang}>
            <ThemeCtx.Provider value={theme}>
                <div className="min-h-screen bg-bg text-muted antialiased">
                    <Nav route={route} onTheme={toggle} />
                    <main className="mx-auto max-w-[720px] overflow-x-clip px-6 pb-24">
                        <Page route={route} />
                    </main>
                    <Footer route={route} />
                </div>
            </ThemeCtx.Provider>
        </LangCtx.Provider>
    );
}
