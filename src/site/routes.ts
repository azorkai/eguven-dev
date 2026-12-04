/* Every address the site answers, in one table shared by the server (which
   renders the first HTML) and the browser (which hydrates it).

   English lives at the root, Turkish under /tr:
     /                       /tr
     /services               /tr/hizmetler
     /services/<slug>        /tr/hizmetler/<slug>
     /cv                     /tr/cv
*/
import type { Lang, ServiceId } from './types';
import { SERVICE_LIST, SERVICES } from './services';

export type Route =
    | { kind: 'home'; lang: Lang }
    | { kind: 'services'; lang: Lang }
    | { kind: 'service'; lang: Lang; id: ServiceId }
    | { kind: 'cv'; lang: Lang }
    | { kind: 'notfound'; lang: Lang };

export const SITE = 'https://eguven.dev';

const SERVICES_BASE: Record<Lang, string> = { en: '/services', tr: '/tr/hizmetler' };

export function pathFor(route: Route): string {
    const tr = route.lang === 'tr';
    switch (route.kind) {
        case 'home': return tr ? '/tr' : '/';
        case 'services': return SERVICES_BASE[route.lang];
        case 'service': return `${SERVICES_BASE[route.lang]}/${SERVICES[route.id][route.lang].slug}`;
        case 'cv': return tr ? '/tr/cv' : '/cv';
        case 'notfound': return tr ? '/tr' : '/';
    }
}

export const urlFor = (route: Route) => SITE + pathFor(route);

export function langFromPath(pathname: string): Lang {
    return pathname === '/tr' || pathname.startsWith('/tr/') ? 'tr' : 'en';
}

export function resolve(pathname: string): Route {
    const lang = langFromPath(pathname);
    const rest = lang === 'tr' ? pathname.slice(3) : pathname;
    if (rest === '' || rest === '/') return { kind: 'home', lang };
    if (rest === '/cv') return { kind: 'cv', lang };
    const base = lang === 'tr' ? '/hizmetler' : '/services';
    if (rest === base) return { kind: 'services', lang };
    if (rest.startsWith(base + '/')) {
        const slug = rest.slice(base.length + 1);
        const hit = SERVICE_LIST.find((s) => s[lang].slug === slug);
        if (hit) return { kind: 'service', lang, id: hit.id };
    }
    return { kind: 'notfound', lang };
}

/* The same page in the other language. */
export function sibling(route: Route): Route {
    return { ...route, lang: route.lang === 'en' ? 'tr' : 'en' } as Route;
}

/* Every real page, both editions: the sitemap and the pre-render list. */
export const ALL_ROUTES: Route[] = (['en', 'tr'] as Lang[]).flatMap((lang): Route[] => [
    { kind: 'home', lang },
    { kind: 'services', lang },
    ...SERVICE_LIST.map((s): Route => ({ kind: 'service', lang, id: s.id })),
    { kind: 'cv', lang },
]);
