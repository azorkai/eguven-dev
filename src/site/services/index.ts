import type { Lang, Package, Service, ServiceId } from '../types';
import aiAgents from './ai-agents';
import aiAssistant from './ai-assistant';
import crm from './crm';
import seo from './seo';
import googleAds from './google-ads';
import metaAds from './meta-ads';
import social from './social';
import web from './web';

/* The order services appear in, everywhere: home cards, the services list,
   the sitemap and llms.txt. */
export const SERVICE_LIST: Service[] = [aiAgents, aiAssistant, crm, seo, googleAds, metaAds, social, web];

export const SERVICES = Object.fromEntries(SERVICE_LIST.map((s) => [s.id, s])) as Record<ServiceId, Service>;

/* The cheapest priced package, for "from $150" lines. null when every package is quoted. */
export function startingPackage(id: ServiceId, lang: Lang): Package | null {
    /* The first priced package is the entry offer. Not the cheapest one: on the
       Turkish SEO page that would be a single 250 TL article, an add-on. */
    return SERVICES[id][lang].pricing.packages.find((p) => p.price !== null) ?? null;
}

export function formatPrice(price: number, currency: Package['currency']): string {
    if (currency === 'USD') return `$${new Intl.NumberFormat('en-US').format(price)}`;
    return `${new Intl.NumberFormat('tr-TR').format(price)} TL`;
}
