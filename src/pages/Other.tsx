import { FEATURED_REPOS, LANG_COLOR, LINKS, REPOS } from '../content';
import { CV } from '../site/cv';
import { pathFor } from '../site/routes';
import { Arrow, ArrowUp, Chat, Contact, Eyebrow, ExtLink, GPat, Sec, SecHead, Ticks, whatsappUrl, useCopy, useLang } from '../ui';
import { PriceBoard, Process, ServiceCards } from './Home';
import { DataTable, PageHero, Part, Toc } from './ServicePage';

/* ------------------------------------------------------------------ /services */

export function ServicesIndex() {
    const t = useCopy();
    const lang = useLang();
    const x = t.ui.index;
    return (
        <>
            <PageHero
                crumbs={[[t.nav.home, pathFor({ kind: 'home', lang })], [x.h1, null]]}
                eyebrow={t.services.label}
                h1={x.h1}
                answer={x.answer}
            >
                <p className="mt-5 max-w-[64ch]">{x.intro}</p>
                <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                    <a href={whatsappUrl(t.hero.whatsappText)} target="_blank" rel="noopener noreferrer" className="btn btn-accent"><Chat />{t.ui.talk}</a>
                    <a href="#contact" className="btn">{t.ui.form}<Arrow /></a>
                </div>
            </PageHero>

            <Sec id="list">
                <ServiceCards headingLevel={2} long />
            </Sec>

            <Sec id="prices" band>
                <SecHead label={t.prices.label} title={t.prices.h2} lead={t.prices.lead} />
                <PriceBoard />
                <p className="mt-6 max-w-[70ch] text-[14px] text-faint">{t.services.note}</p>
            </Sec>

            <Sec id="process">
                <SecHead label={t.process.label} title={t.process.h2} />
                <Process />
            </Sec>

            <Contact />
        </>
    );
}

/* ------------------------------------------------------------------ /cv */

export function CvPage() {
    const t = useCopy();
    const lang = useLang();
    const c = CV[lang];
    const L = c.labels;
    return (
        <>
            <PageHero crumbs={[[t.nav.home, pathFor({ kind: 'home', lang })], [t.nav.cv, null]]} eyebrow={c.role} h1={c.h1} answer={c.answer}>
                <p className="mt-5 max-w-[64ch]">{c.open}</p>
                <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                    <a href={LINKS.cv} target="_blank" rel="noopener" className="btn btn-accent">{c.pdf}</a>
                    <a href={`mailto:${LINKS.email}`} className="btn">{LINKS.email}</a>
                </div>
                <p className="mono mt-7 flex flex-wrap gap-x-6 gap-y-2 text-[12.5px] tracking-[0.06em]">
                    <ExtLink href={LINKS.linkedin} className="hover:text-fg">LinkedIn</ExtLink>
                    <ExtLink href={LINKS.github} className="hover:text-fg">GitHub</ExtLink>
                    <ExtLink href={LINKS.x} className="hover:text-fg">X</ExtLink>
                </p>
            </PageHero>

            <div className="wrap grid gap-12 py-16 sm:py-20 lg:grid-cols-[200px_minmax(0,1fr)] lg:gap-16">
                <div>
                    <Toc items={[['experience', L.experience], ['projects', L.projects], ['skills', L.skills], ['oss', L.oss], ['education', L.education], ['more', L.more]]} />
                </div>
                <div className="min-w-0">
                    <Part id="experience" title={L.experience}>
                        <ol className="relative max-w-[860px] border-l border-line">
                            {c.experience.map((e, i) => (
                                <li key={e.role + e.years} className="relative pb-12 pl-7 last:pb-0 sm:pl-10">
                                    <span className={`absolute top-1.5 -left-[5px] h-[9px] w-[9px] ${i === 0 ? 'bg-accent' : 'bg-line'}`} aria-hidden="true" />
                                    <p className="mono text-[12px] tracking-[0.08em] text-faint">{e.years}</p>
                                    <h3 className="h-card mt-2">{e.role}</h3>
                                    <p className="mt-1 text-[15px]">
                                        {e.href ? <a href={e.href} target="_blank" rel="noopener noreferrer" className="link">{e.org}</a> : e.org}
                                    </p>
                                    <Ticks items={e.points} className="mt-4" />
                                </li>
                            ))}
                        </ol>
                    </Part>

                    <Part id="projects" title={L.projects}>
                        <div className="grid gap-4 md:grid-cols-2">
                            {c.projects.map((p) => (
                                <a key={p.name} href={p.href} target="_blank" rel="noopener noreferrer" className="card card-hover group block p-6 sm:p-7">
                                    <p className="mono text-[12px] tracking-[0.08em] text-faint">{p.years}</p>
                                    <h3 className="h-card mt-2 flex items-center gap-2">{p.name}<ArrowUp className="text-faint transition-colors group-hover:text-accent" /></h3>
                                    <p className="mt-3 text-[15px] leading-relaxed">{p.text}</p>
                                </a>
                            ))}
                        </div>
                    </Part>

                    <Part id="skills" title={L.skills}>
                        <DataTable head={[L.skills, '']} rows={c.skills.map(([a, b]) => [a, b])} />
                    </Part>

                    <Part id="oss" title={L.oss}>
                        <ul className="grid-lines md:grid-cols-2">
                            {REPOS.slice(0, FEATURED_REPOS + 3).map((r) => (
                                <li key={r.name}>
                                    <a href={r.href} target="_blank" rel="noopener noreferrer" className="group flex h-full flex-col p-6 transition-colors hover:bg-raise">
                                        <span className="flex items-center justify-between gap-3">
                                            <span className="mono truncate text-[14px] font-medium text-fg">{r.name}</span>
                                            <span className="mono flex shrink-0 items-center gap-1.5 text-[12px] text-faint">
                                                <span className="h-2 w-2 rounded-full" style={{ background: LANG_COLOR[r.lang] }} />
                                                {r.lang}
                                            </span>
                                        </span>
                                        <span className="mt-2 text-[14.5px] leading-relaxed">{r.desc[lang]}</span>
                                    </a>
                                </li>
                            ))}
                        </ul>
                        <ExtLink href={LINKS.github} className="more mt-6">{t.oss.more}</ExtLink>
                    </Part>

                    <Part id="education" title={L.education}>
                        <p className="text-[18px] text-fg"><span className="font-semibold">{c.education.degree}</span> <span className="text-muted">· {c.education.school}</span></p>
                        <p className="mono mt-2 text-[12px] tracking-[0.08em] text-faint">{c.education.years}</p>
                    </Part>

                    <Part id="more" title={L.more}>
                        <dl className="max-w-[860px] border-t border-line">
                            {c.more.map(([a, b]) => (
                                <div key={a} className="grid gap-1 border-b border-line py-4 sm:grid-cols-[11rem_minmax(0,1fr)] sm:gap-6">
                                    <dt className="label pt-1">{a}</dt>
                                    <dd className="text-[15.5px]">{b}</dd>
                                </div>
                            ))}
                        </dl>
                    </Part>

                    <Part title={L.services}>
                        <p className="max-w-[64ch]">{c.servicesText}</p>
                        <a href={pathFor({ kind: 'services', lang })} className="more mt-6">{t.services.all}<Arrow /></a>
                    </Part>
                </div>
            </div>

            <Contact />
        </>
    );
}

/* ------------------------------------------------------------------ 404 */

export function NotFound() {
    const t = useCopy();
    const lang = useLang();
    return (
        <section className="relative overflow-clip">
            <GPat size={640} arc at={{ right: -220, top: -120 }} className="opacity-90 max-sm:opacity-40" />
            <div className="wrap relative py-28 sm:py-40">
                <Eyebrow>404</Eyebrow>
                <h1 className="h-page mt-6 max-w-[16ch]">{t.ui.notFound.title}</h1>
                <p className="lead mt-6 max-w-[48ch]">{t.ui.notFound.text}</p>
                <div className="mt-10 flex flex-col gap-3 sm:flex-row">
                    <a href={pathFor({ kind: 'home', lang })} className="btn btn-accent">{t.ui.notFound.home}</a>
                    <a href={pathFor({ kind: 'services', lang })} className="btn">{t.services.all}<Arrow /></a>
                </div>
            </div>
        </section>
    );
}
