/* The Güven Yazılım mark, "Yarıton G": a 15 x 15 halftone grid where the dots
   that draw the G grow from the bottom-left to the top-right, and every other
   cell keeps a small ghost dot. Same formula as the logo files
   (Desktop/Borç Çıkış Planı/logo, uret.cjs), in a 1000-unit square.

   Used by scripts/brand.mjs (the SVG files in public/brand and the OG images)
   and by the hero canvas in the browser. No imports on purpose: Node runs this
   file directly with type stripping. */

export type Dot = { cx: number; cy: number; r: number; on: boolean };

export const GRID = 15;
export const CELL = 1000 / GRID;

export function markDots(ghost = true): Dot[] {
    const h = (GRID - 1) / 2;
    const out: Dot[] = [];
    for (let i = 0; i < GRID; i++) {
        for (let j = 0; j < GRID; j++) {
            const x = (j - h) / h;
            const y = (i - h) / h;
            const r = Math.hypot(x, y);
            const a = (Math.atan2(y, x) * 180) / Math.PI;
            const on = (r >= 0.5 && r <= 0.96 && !(a > -62 && a < -2)) || (y >= -0.02 && y <= 0.2 && x >= 0.06 && r <= 0.96);
            const t = (x - y + 2) / 4;
            const d = on ? CELL * (0.34 + 0.6 * t) : ghost ? CELL * 0.16 : 0;
            if (d > 0) out.push({ cx: (j + 0.5) * CELL, cy: (i + 0.5) * CELL, r: d / 2, on });
        }
    }
    return out;
}

/* The mark as SVG markup. Ghost dots carry opacity, so used as a CSS mask the
   ghost grid comes out faint in whatever colour the page paints through it. */
/* boost > 1 enlarges the G's dots (capped short of touching) so the mark
   stays legible at logo size, where the small dots would fade. */
export function markSvg({ ghost = true, fill = '#000', ghostOpacity = 0.22, arc = false, boost = 1 }: { ghost?: boolean; fill?: string; ghostOpacity?: number; arc?: boolean; boost?: number } = {}): string {
    const dots = markDots(ghost)
        .map((p) => `<circle cx="${p.cx.toFixed(1)}" cy="${p.cy.toFixed(1)}" r="${(p.on ? Math.min(p.r * boost, CELL * 0.47) : p.r).toFixed(1)}"${p.on ? '' : ` opacity="${ghostOpacity}"`}/>`)
        .join('');
    /* The one light arc of the brand: a thin ring around the G, bright at the
       top right and fading out toward the bottom left. */
    const ring = arc
        ? `<defs><linearGradient id="arc" gradientUnits="userSpaceOnUse" x1="980" y1="40" x2="40" y2="960"><stop offset="0" stop-color="${fill}" stop-opacity="0.9"/><stop offset="0.55" stop-color="${fill}" stop-opacity="0.22"/><stop offset="1" stop-color="${fill}" stop-opacity="0"/></linearGradient></defs><circle cx="500" cy="500" r="585" fill="none" stroke="url(#arc)" stroke-width="3"/>`
        : '';
    const box = arc ? '-100 -100 1200 1200' : '0 0 1000 1000';
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${box}">${ring}<g fill="${fill}">${dots}</g></svg>`;
}
