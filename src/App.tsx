import { LINKS } from './content';
import Home from './pages/Home';
import ServicePage from './pages/ServicePage';
import { CvPage, NotFound, ServicesIndex } from './pages/Other';
import { pathFor, resolve, sibling, type Route } from './site/routes';
import { SERVICE_LIST } from './site/services';
import { Chat, LangCtx, Lockup, Moon, Sun, whatsappUrl, useCopy } from './ui';

/* Rendered on the server only (src/entry-server.tsx). The browser gets the HTML
   and src/client.ts; nothing here hydrates. */

function Nav({ route }: { route: Route }) {
    const t = useCopy();
    const lang = route.lang;
    const home = pathFor({ kind: 'home', lang });
    const onHome = route.kind === 'home';
    const anchor = (id: string) => (onHome ? `#${id}` : `${home}#${id}`);
    const other = route.kind === 'notfound' ? { kind: 'home' as const, lang: lang === 'en' ? 'tr' as const : 'en' as const } : sibling(route);
    const links: [string, string, boolean][] = [
        [t.nav.services, pathFor({ kind: 'services', lang }), route.kind === 'services' || route.kind === 'service'],
        [t.nav.work, anchor('work'), false],
        [t.nav.process, anchor('process'), false],
        [t.nav.prices, anchor('prices'), false],
        [t.nav.cv, pathFor({ kind: 'cv', lang }), route.kind === 'cv'],
    ];
    const langLink = (
        <a href={pathFor(other)} hrefLang={other.lang} data-lang-switch className="iconbtn mono !w-auto px-2.5 text-[12.5px] font-medium tracking-[0.12em]" aria-label={lang === 'en' ? 'Türkçe' : 'English'}>
            {lang === 'en' ? 'TR' : 'EN'}
        </a>
    );
    const themeBtn = (
        <button type="button" data-theme-toggle className="iconbtn" aria-label={t.nav.theme}>
            <Sun className="only-dark" />
            <Moon className="only-light" />
        </button>
    );
    return (
        <header data-nav className="nav">
            <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-lg focus:bg-card focus:px-3 focus:py-2 focus:text-fg">{t.nav.skip}</a>
            <div className="wrap flex h-[68px] items-center justify-between gap-4">
                <a href={home} aria-label="Güven Yazılım" className="shrink-0"><Lockup size={26} /></a>
                <nav aria-label="Main" className="flex items-center gap-1 max-[979px]:hidden">
                    {links.map(([name, href, current]) => (
                        <a key={name} href={href} className="navlink" aria-current={current ? 'page' : undefined}>{name}</a>
                    ))}
                </nav>
                <div className="flex items-center gap-1">
                    <span className="max-[979px]:hidden">{langLink}</span>
                    {themeBtn}
                    <a href={whatsappUrl(t.hero.whatsappText)} target="_blank" rel="noopener noreferrer" className="btn btn-accent btn-sm ml-2 max-[979px]:hidden"><Chat />WhatsApp</a>
                    <button type="button" data-menu className="iconbtn menu-burger min-[980px]:hidden" aria-expanded="false" aria-controls="menu" aria-label={t.nav.menu}>
                        <span className="block w-[18px]"><i /><i /><i /></span>
                    </button>
                </div>
            </div>
            <div id="menu" className="menu border-t border-line min-[980px]:!hidden">
                <nav aria-label="Mobile" className="wrap flex flex-col py-4">
                    {links.map(([name, href, current]) => (
                        <a key={name} href={href} aria-current={current ? 'page' : undefined} className="display flex items-center justify-between border-b border-line py-4 text-[26px] tracking-[-0.03em]">
                            {name}<span className="text-accent" aria-hidden="true">→</span>
                        </a>
                    ))}
                    <div className="mt-6 flex items-center gap-3">
                        <a href={whatsappUrl(t.hero.whatsappText)} target="_blank" rel="noopener noreferrer" className="btn btn-accent flex-1"><Chat />{t.hero.whatsapp}</a>
                        {langLink}
                    </div>
                </nav>
            </div>
        </header>
    );
}

function Footer({ route }: { route: Route }) {
    const t = useCopy();
    const lang = route.lang;
    const home = pathFor({ kind: 'home', lang });
    const col = 'space-y-2.5 text-[14.5px]';
    const a = 'text-muted transition-colors hover:text-fg';
    return (
        <footer className="relative overflow-clip border-t border-line">
            <div className="wrap grid gap-12 pt-16 pb-12 sm:pt-20 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_0.7fr_0.8fr]">
                <div className="max-w-[380px]">
                    <Lockup size={30} />
                    <p className="mt-6 text-[14.5px] leading-relaxed">{t.footer.about}</p>
                    <p className="mt-5 text-[14.5px]">
                        <a href={`mailto:${LINKS.email}`} className="link">{LINKS.email}</a>
                        <span className="mx-2 text-faint">·</span>
                        <a href={whatsappUrl(t.hero.whatsappText)} target="_blank" rel="noopener noreferrer" className="link">WhatsApp</a>
                    </p>
                </div>
                <div>
                    <p className="label mb-5">{t.nav.services}</p>
                    <ul className={col}>
                        {SERVICE_LIST.map((s) => (
                            <li key={s.id}><a href={pathFor({ kind: 'service', lang, id: s.id })} className={a}>{s[lang].name}</a></li>
                        ))}
                    </ul>
                </div>
                <div>
                    <p className="label mb-5">{t.footer.site}</p>
                    <ul className={col}>
                        <li><a href={home} className={a}>{t.nav.home}</a></li>
                        <li><a href={pathFor({ kind: 'services', lang })} className={a}>{t.ui.index.h1}</a></li>
                        <li><a href={`${home}#work`} className={a}>{t.nav.work}</a></li>
                        <li><a href={pathFor({ kind: 'cv', lang })} className={a}>{t.nav.cv}</a></li>
                        <li><a href="#contact" className={a}>{t.nav.contact}</a></li>
                    </ul>
                </div>
                <div>
                    <p className="label mb-5">{t.footer.elsewhere}</p>
                    <ul className={col}>
                        <li><a href={LINKS.linkedinCompany} target="_blank" rel="noopener noreferrer" className={a}>{t.footer.company}</a></li>
                        <li><a href={LINKS.linkedin} target="_blank" rel="noopener noreferrer me" className={a}>{t.footer.personal}</a></li>
                        <li><a href={LINKS.github} target="_blank" rel="noopener noreferrer me" className={a}>GitHub</a></li>
                        <li><a href={LINKS.x} target="_blank" rel="noopener noreferrer me" className={a}>X</a></li>
                    </ul>
                </div>
            </div>
            <div className="wrap mono text-[12px] tracking-[0.06em] text-faint">
                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line py-6">
                <span>© {new Date().getFullYear()} {t.footer.rights}</span>
                <span className="flex items-center gap-5">
                    <span>{t.footer.local} <span data-clock /></span>
                    <a href={pathFor(route.kind === 'notfound' ? { kind: 'home', lang: lang === 'en' ? 'tr' : 'en' } : sibling(route))} data-lang-switch className="hover:text-fg">{lang === 'en' ? 'Türkçe' : 'English'}</a>
                </span>
                </div>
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

export default function App({ path }: { path: string }) {
    const route = resolve(path);
    return (
        <LangCtx.Provider value={route.lang}>
            <Nav route={route} />
            <main id="main">
                <Page route={route} />
            </main>
            <Footer route={route} />
        </LangCtx.Provider>
    );
}
