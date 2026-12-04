/* Server-side rendering entry, built with `vite build --ssr` into dist-server/.
   server/index.js imports it once at start and renders every page into the
   first HTML, so Google and AI crawlers that do not run JavaScript read the
   whole page: headings, text, prices, FAQ and JSON-LD. */
/* eslint-disable react-refresh/only-export-components -- server entry, never hot-reloaded */
import { renderToString } from 'react-dom/server';
import App from './App';
import { llmsTxt } from './site/llms';
import { ALL_ROUTES, pathFor, resolve } from './site/routes';
import { buildHead, headTags, sitemapXml } from './site/seo';

export function render(path: string) {
    const route = resolve(path);
    const head = buildHead(route);
    return {
        status: route.kind === 'notfound' ? 404 : 200,
        lang: route.lang,
        title: head.title,
        description: head.description,
        headTags: headTags(head),
        html: renderToString(<App path={path} />),
    };
}

export const PATHS = ALL_ROUTES.map(pathFor);
export { sitemapXml, llmsTxt };
export { ogCards } from './site/seo';
