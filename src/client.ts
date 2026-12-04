/* Everything the browser runs. The pages arrive fully rendered from the server
   (src/entry-server.tsx); this adds the few behaviours on top: theme switch,
   language switch that keeps the section, the mobile menu, section fade-in,
   the Istanbul clock, the hero's halftone G that answers the pointer, and the
   contact form with its captcha loaded only when the form comes near. */
import './index.css';
import { CELL, markDots } from './site/mark';

const root = document.documentElement;
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const $$ = <T extends Element = HTMLElement>(sel: string, el: ParentNode = document) => Array.from(el.querySelectorAll<T>(sel));
const isDark = () => root.classList.contains('dark');

/* ------------------------------------------------------------------ theme */

const themeListeners: (() => void)[] = [];
$$('[data-theme-toggle]').forEach((b) =>
    b.addEventListener('click', () => {
        const dark = !isDark();
        root.classList.toggle('dark', dark);
        const bg = dark ? '#0b0b0c' : '#fbfbfa';
        root.style.backgroundColor = bg;
        document.querySelector('meta[name="theme-color"]')?.setAttribute('content', bg);
        try { localStorage.setItem('eg:theme', dark ? 'dark' : 'light'); } catch { /* private window */ }
        themeListeners.forEach((f) => f());
    }),
);

/* Same page in the other language, same section. */
$$<HTMLAnchorElement>('[data-lang-switch]').forEach((a) =>
    a.addEventListener('click', (e) => {
        e.preventDefault();
        window.location.assign(a.getAttribute('href') + window.location.hash);
    }),
);

/* ------------------------------------------------------------------ nav */

const nav = document.querySelector<HTMLElement>('[data-nav]');
if (nav) {
    const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    const btn = nav.querySelector<HTMLButtonElement>('[data-menu]');
    const setOpen = (open: boolean) => {
        nav.classList.toggle('open', open);
        btn?.setAttribute('aria-expanded', String(open));
    };
    btn?.addEventListener('click', () => setOpen(!nav.classList.contains('open')));
    $$('#menu a', nav).forEach((a) => a.addEventListener('click', () => setOpen(false)));
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setOpen(false); });
    matchMedia('(min-width: 980px)').addEventListener('change', (m) => { if (m.matches) setOpen(false); });
}

/* ------------------------------------------------------------------ reveal */

/* Only what starts below the fold is held back; anything already on screen
   (a tall window, a print, a crawler's snapshot) is never hidden. */
if (!still && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
        entries.forEach((e) => {
            if (e.isIntersecting) { e.target.classList.remove('pending'); io.unobserve(e.target); }
        });
    }, { rootMargin: '0px 0px -8% 0px' });
    $$('.reveal').forEach((el) => {
        if (el.getBoundingClientRect().top > window.innerHeight) { el.classList.add('pending'); io.observe(el); }
    });
}

/* ------------------------------------------------------------------ clock */

const clocks = $$('[data-clock]');
if (clocks.length) {
    const fmt = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Istanbul', hour: '2-digit', minute: '2-digit' });
    const tick = () => clocks.forEach((c) => { c.textContent = fmt.format(new Date()); });
    tick();
    setInterval(tick, 15000);
}

/* ------------------------------------------------------------------ copy */

$$<HTMLButtonElement>('[data-copy]').forEach((b) => {
    const label = b.textContent;
    b.addEventListener('click', async () => {
        try {
            await navigator.clipboard.writeText(b.dataset.copy || '');
            b.textContent = b.dataset.done || label;
            setTimeout(() => { b.textContent = label; }, 1600);
        } catch { /* clipboard blocked */ }
    });
});

/* ------------------------------------------------------------------ hero G */

/* The Yarıton G as a canvas: the same dots as public/brand/g-arc.svg, which
   stays underneath until the first frame. Near the pointer the G's dots swell
   and the ghost grid lights up, so the mark seems to notice you. It moves only
   while the pointer moves; with reduced motion it is a still picture. */
function halftone(box: HTMLElement) {
    const canvas = document.createElement('canvas');
    canvas.setAttribute('aria-hidden', 'true');
    box.appendChild(canvas);
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dots = markDots(true);
    const PAD = 100;
    const UNITS = 1000 + PAD * 2;
    const REACH = 300;
    let size = 0, scale = 1, dpr = 1;
    let color = '#e5532d';
    let fx = 500, fy = 500, tx = 500, ty = 500;
    let presence = 0, target = 0;
    let raf = 0;

    const readColor = () => {
        color = getComputedStyle(root).getPropertyValue('--accent').trim() || color;
    };

    const resize = () => {
        const r = box.getBoundingClientRect();
        size = r.width;
        dpr = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = Math.round(size * dpr);
        canvas.height = Math.round(size * dpr);
        scale = size / UNITS;
        draw();
    };

    const draw = () => {
        ctx.setTransform(dpr * scale, 0, 0, dpr * scale, dpr * scale * PAD, dpr * scale * PAD);
        ctx.clearRect(-PAD, -PAD, UNITS, UNITS);

        /* the one light arc */
        const g = ctx.createLinearGradient(980, 40, 40, 960);
        g.addColorStop(0, color);
        g.addColorStop(0.55, color + '38');
        g.addColorStop(1, color + '00');
        ctx.globalAlpha = 0.9;
        ctx.strokeStyle = g;
        ctx.lineWidth = Math.max(3, 1.4 / scale);
        ctx.beginPath();
        ctx.arc(500, 500, 585, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = color;
        const ghostMax = CELL * 0.3;
        for (const d of dots) {
            const dist = Math.hypot(d.cx - fx, d.cy - fy);
            let k = Math.max(0, 1 - dist / REACH);
            k = k * k * (3 - 2 * k) * presence;
            let r = d.r;
            let a = 1;
            if (d.on) {
                r = Math.min(d.r * (1 + 0.42 * k), CELL * 0.5);
            } else {
                r = d.r + (ghostMax - d.r) * k;
                a = 0.22 + 0.7 * k;
            }
            ctx.globalAlpha = a;
            ctx.beginPath();
            ctx.arc(d.cx, d.cy, r, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.globalAlpha = 1;
    };

    const frame = () => {
        fx += (tx - fx) * 0.14;
        fy += (ty - fy) * 0.14;
        presence += (target - presence) * 0.08;
        draw();
        const moving = Math.abs(tx - fx) + Math.abs(ty - fy) > 0.5 || Math.abs(target - presence) > 0.004;
        raf = moving ? requestAnimationFrame(frame) : 0;
    };
    const kick = () => { if (!raf) raf = requestAnimationFrame(frame); };

    readColor();
    resize();
    box.classList.add('live');
    new ResizeObserver(resize).observe(box);
    themeListeners.push(() => { readColor(); draw(); });

    if (still) return;
    const area = box.closest('section') || document.body;
    area.addEventListener('pointermove', (e) => {
        const r = canvas.getBoundingClientRect();
        tx = (e.clientX - r.left) / scale - PAD;
        ty = (e.clientY - r.top) / scale - PAD;
        target = e.pointerType === 'mouse' ? 1 : 0.8;
        kick();
    }, { passive: true });
    area.addEventListener('pointerleave', () => { target = 0; kick(); });
}
$$('[data-halftone]').forEach(halftone);

/* ------------------------------------------------------------------ contact */

type TurnstileApi = {
    render: (el: HTMLElement, o: Record<string, unknown>) => string;
    reset: (id?: string) => void;
    remove: (id: string) => void;
};
declare global { interface Window { turnstile?: TurnstileApi } }

function contactForm(form: HTMLFormElement) {
    const btn = form.querySelector<HTMLButtonElement>('button[type="submit"]')!;
    const status = form.querySelector<HTMLElement>('[data-status]')!;
    const box = form.querySelector<HTMLElement>('[data-turnstile]')!;
    const msg = form.dataset;
    const startedAt = Date.now();
    let token = '';
    let siteKey = '';
    let widget = '';
    let started = false;

    const setToken = (v: string) => {
        token = v;
        btn.disabled = !token;
        if (token && status.textContent === msg.verify) status.textContent = '';
    };

    const draw = () => {
        if (!window.turnstile || !siteKey) return;
        if (widget) window.turnstile.remove(widget);
        widget = window.turnstile.render(box, {
            sitekey: siteKey,
            theme: isDark() ? 'dark' : 'light',
            size: 'flexible',
            callback: setToken,
            'expired-callback': () => setToken(''),
            'error-callback': () => setToken(''),
        });
        if (!token) status.textContent = msg.verify || '';
    };

    /* The captcha weighs more than the rest of the page together, so it loads
       only when the form is close to the screen or someone starts typing. */
    const start = async () => {
        if (started) return;
        started = true;
        try {
            const cfg = await fetch('/api/config').then((r) => (r.ok ? r.json() : null));
            siteKey = cfg?.turnstileSiteKey || '';
        } catch { /* offline */ }
        if (!siteKey) return;
        const s = document.createElement('script');
        s.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
        s.async = true;
        s.onload = draw;
        document.head.appendChild(s);
    };

    if ('IntersectionObserver' in window) {
        const io = new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) { io.disconnect(); start(); } }, { rootMargin: '500px 0px' });
        io.observe(form);
    } else start();
    form.addEventListener('focusin', start);
    themeListeners.push(() => { if (widget) { setToken(''); draw(); } });

    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        if (!token || btn.dataset.busy) return;
        const f = new FormData(form);
        btn.dataset.busy = '1';
        btn.disabled = true;
        status.textContent = msg.sending || '';
        try {
            const res = await fetch('/api/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    name: String(f.get('name') || ''),
                    email: String(f.get('email') || ''),
                    message: String(f.get('message') || ''),
                    company: String(f.get('company') || ''),
                    startedAt,
                    token,
                }),
            });
            if (!res.ok) throw new Error(String(res.status));
            status.textContent = msg.sent || '';
            form.reset();
        } catch {
            status.textContent = msg.error || '';
        } finally {
            delete btn.dataset.busy;
            token = '';
            btn.disabled = true;
            if (widget) window.turnstile?.reset(widget);
        }
    });
}
$$<HTMLFormElement>('[data-contact]').forEach(contactForm);
