import { useEffect, useRef } from 'react';

/* The one visual on the page: a halftone field whose dots swell toward a focal
   point. The point drifts after the pointer, so the field reads as alive without
   ever moving on its own. Static under prefers-reduced-motion. Colour comes from
   --accent, so it follows the theme. */
export default function Halftone({ className = '' }: { className?: string }) {
    const ref = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = ref.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
        const STEP = 16;
        let w = 0, h = 0, dpr = 1;
        let fx = 0, fy = 0, tx = 0, ty = 0;
        let raf = 0;
        let color = '#ff7b54';

        const readColor = () => {
            color = getComputedStyle(document.documentElement).getPropertyValue('--accent').trim() || color;
        };

        const resize = () => {
            const r = canvas.getBoundingClientRect();
            dpr = Math.min(window.devicePixelRatio || 1, 2);
            w = r.width; h = r.height;
            canvas.width = Math.round(w * dpr);
            canvas.height = Math.round(h * dpr);
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            if (!fx && !fy) { fx = tx = w * 0.62; fy = ty = h * 0.48; }
            draw();
        };

        const draw = () => {
            ctx.clearRect(0, 0, w, h);
            ctx.fillStyle = color;
            const reach = Math.min(w, h) * 0.55;
            for (let row = 0, y = STEP / 2; y < h; y += STEP, row++) {
                const off = row % 2 ? STEP / 2 : 0;
                for (let x = STEP / 2 + off; x < w; x += STEP) {
                    const d = Math.hypot(x - fx, (y - fy) * 1.15);
                    const t = 1 - d / reach;
                    if (t <= 0.04) continue;
                    // soft edge toward the canvas borders so the field never ends in a hard line
                    const edge = Math.min(x / 60, (w - x) / 60, y / 40, (h - y) / 40, 1);
                    const r = (STEP * 0.42) * t * t * Math.max(edge, 0);
                    if (r < 0.35) continue;
                    ctx.globalAlpha = 0.25 + 0.75 * t;
                    ctx.beginPath();
                    ctx.arc(x, y, r, 0, Math.PI * 2);
                    ctx.fill();
                }
            }
            ctx.globalAlpha = 1;
        };

        const tick = () => {
            fx += (tx - fx) * 0.08;
            fy += (ty - fy) * 0.08;
            draw();
            raf = Math.abs(tx - fx) + Math.abs(ty - fy) > 0.5 ? requestAnimationFrame(tick) : 0;
        };

        const onMove = (e: PointerEvent) => {
            const r = canvas.getBoundingClientRect();
            // follow the pointer loosely and stay inside the field
            tx = Math.max(w * 0.3, Math.min(w * 0.85, w * 0.62 + (e.clientX - r.left - w * 0.62) * 0.35));
            ty = Math.max(h * 0.3, Math.min(h * 0.7, h * 0.48 + (e.clientY - r.top - h * 0.48) * 0.35));
            if (!raf) raf = requestAnimationFrame(tick);
        };

        readColor();
        resize();
        const ro = new ResizeObserver(resize);
        ro.observe(canvas);
        const mo = new MutationObserver(() => { readColor(); draw(); });
        mo.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
        if (!still) window.addEventListener('pointermove', onMove, { passive: true });

        return () => {
            ro.disconnect();
            mo.disconnect();
            window.removeEventListener('pointermove', onMove);
            cancelAnimationFrame(raf);
        };
    }, []);

    return <canvas ref={ref} aria-hidden="true" className={className} />;
}
