import { FEATURED_REPOS, LANG_COLOR, LINKS, REPOS } from '../content';
import { CV } from '../site/cv';
import { pathFor } from '../site/routes';
import { SERVICE_LIST, startingPackage } from '../site/services';
import { Arrow, Bullets, Contact, ExtLink, Part, PriceText, Section, whatsappUrl, useCopy, useLang } from '../ui';
import { Process } from './Home';
import { Crumbs, DataTable } from './ServicePage';

/* ------------------------------------------------------------------ /services */

export function ServicesIndex() {
    const t = useCopy();
    const lang = useLang();
    const x = t.ui.index;
    return (
        <>
            <Crumbs items={[[t.nav.home, pathFor({ kind: 'home', lang })], [x.h1, null]]} />
            <header className="pt-8">
                <h1 className="text-[34px] leading-[1.1] font-semibold tracking-[-0.035em] text-fg sm:text-[42px]">{x.h1}</h1>
                <p className="mt-6 text-lg leading-relaxed text-fg">{x.answer}</p>
                <p className="mt-4 text-muted">{x.intro}</p>
                <div className="mt-8 flex flex-wrap gap-2">
                    <a href={whatsappUrl(t.hero.whatsappText)} target="_blank" rel="noopener noreferrer" className="btn btn-solid">{t.ui.talk}</a>
                    <a href="#contact" className="btn">{t.ui.form}</a>
                </div>
            </header>

            <div className="mt-14 space-y-px overflow-hidden rounded-xl border border-line bg-line">
                {SERVICE_LIST.map((s, i) => {
                    const p = s[lang];
                    const href = pathFor({ kind: 'service', lang, id: s.id });
                    const start = startingPackage(s.id, lang);
                    return (
                        <section key={s.id} className="group relative bg-bg p-5 transition-colors hover:bg-raise sm:p-6">
                            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                                <h2 className="text-xl font-semibold tracking-[-0.02em] text-fg">
                                    <span className="mono mr-3 text-xs text-accent">0{i + 1}</span>
                                    <a href={href} className="after:absolute after:inset-0 after:content-['']">{p.name}</a>
                                </h2>
                                <span className="mono text-sm text-fg">
                                    {start && <span className="text-faint">{t.services.from} </span>}
                                    <PriceText pkg={start} />
                                </span>
                            </div>
                            <p className="mt-2 text-[15px] text-muted">{p.answer}</p>
                            <span className="mono mt-3 inline-block text-xs text-faint transition-colors group-hover:text-accent">{t.services.more} →</span>
                        </section>
                    );
                })}
            </div>
            <p className="mt-4 text-sm text-faint">{t.services.note}</p>

            <Part title={t.process.label}>
                <Process />
            </Part>

            <Contact />
        </>
    );
}

/* ------------------------------------------------------------------ /cv */

export function CvPage() {
    const t = useCopy();
    const lang = useLang();
    const c = CV[lang];
    return (
        <>
            <Crumbs items={[[t.nav.home, pathFor({ kind: 'home', lang })], [t.nav.cv, null]]} />
            <header className="pt-8">
                <p className="label mb-4">{c.role}</p>
                <h1 className="text-[34px] leading-[1.1] font-semibold tracking-[-0.035em] text-fg sm:text-[42px]">{c.h1}</h1>
                <p className="mt-6 text-lg leading-relaxed text-fg">{c.answer}</p>
                <p className="mt-4 text-muted">{c.open}</p>
                <div className="mt-8 flex flex-wrap gap-2">
                    <a href={LINKS.cv} target="_blank" rel="noopener" className="btn btn-solid">{c.pdf}</a>
                    <a href={`mailto:${LINKS.email}`} className="btn">{LINKS.email}</a>
                    <ExtLink href={LINKS.linkedin} className="btn">LinkedIn</ExtLink>
                    <ExtLink href={LINKS.github} className="btn">GitHub</ExtLink>
                </div>
            </header>

            <Part title={c.labels.experience}>
                <ol className="space-y-10">
                    {c.experience.map((e) => (
                        <li key={e.role + e.years} className="grid gap-1 sm:grid-cols-[9.5rem_1fr] sm:gap-6">
                            <span className="mono pt-1 text-xs text-faint">{e.years}</span>
                            <div>
                                <h3 className="font-semibold text-fg">{e.role}</h3>
                                <p className="text-[15px] text-muted">
                                    {e.href ? <a href={e.href} target="_blank" rel="noopener noreferrer" className="link">{e.org}</a> : e.org}
                                </p>
                                <Bullets items={e.points} className="mt-3" />
                            </div>
                        </li>
                    ))}
                </ol>
            </Part>

            <Part title={c.labels.projects}>
                <ol className="space-y-8">
                    {c.projects.map((p) => (
                        <li key={p.name} className="grid gap-1 sm:grid-cols-[9.5rem_1fr] sm:gap-6">
                            <span className="mono pt-1 text-xs text-faint">{p.years}</span>
                            <div>
                                <h3 className="font-semibold text-fg"><a href={p.href} target="_blank" rel="noopener noreferrer" className="link">{p.name}</a></h3>
                                <p className="mt-1 text-[15px] text-muted">{p.text}</p>
                            </div>
                        </li>
                    ))}
                </ol>
            </Part>

            <Part title={c.labels.skills}>
                <DataTable head={[c.labels.skills, '']} rows={c.skills.map(([a, b]) => [a, b])} />
            </Part>

            <Part title={c.labels.oss}>
                <ul className="-mx-3">
                    {REPOS.map((r, i) => (
                        <li key={r.name} className={i >= FEATURED_REPOS + 3 ? 'hidden' : ''}>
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
            </Part>

            <Part title={c.labels.education}>
                <p className="text-fg"><span className="font-medium">{c.education.degree}</span> <span className="text-muted">· {c.education.school}</span></p>
                <p className="mono mt-1 text-xs text-faint">{c.education.years}</p>
            </Part>

            <Part title={c.labels.more}>
                <dl className="space-y-3">
                    {c.more.map(([a, b]) => (
                        <div key={a} className="grid gap-1 sm:grid-cols-[9.5rem_1fr] sm:gap-6">
                            <dt className="mono pt-1 text-xs text-faint">{a}</dt>
                            <dd className="text-[15px] text-muted">{b}</dd>
                        </div>
                    ))}
                </dl>
            </Part>

            <Part title={c.labels.services}>
                <p className="text-muted">{c.servicesText}</p>
                <a href={pathFor({ kind: 'services', lang })} className="link mono mt-3 inline-block text-sm">{t.services.all} →</a>
            </Part>

            <Contact />
        </>
    );
}

/* ------------------------------------------------------------------ 404 */

export function NotFound() {
    const t = useCopy();
    const lang = useLang();
    return (
        <Section id="notfound" label="404">
            <h1 className="text-[34px] leading-[1.1] font-semibold tracking-[-0.035em] text-fg">{t.ui.notFound.title}</h1>
            <p className="mt-4 text-muted">{t.ui.notFound.text}</p>
            <div className="mt-8 flex flex-wrap gap-2">
                <a href={pathFor({ kind: 'home', lang })} className="btn btn-solid">{t.ui.notFound.home}</a>
                <a href={pathFor({ kind: 'services', lang })} className="btn">{t.services.all}</a>
            </div>
        </Section>
    );
}
