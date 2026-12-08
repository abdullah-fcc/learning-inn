'use client';

import { useCallback, useEffect, useRef } from 'react';
import { CloudEdge } from './art';

/**
 * The scalloped edge, as two banks of cloud that slide in opposite directions
 * while the section scrolls past — so the silhouette keeps changing and the
 * band below arrives from behind weather rather than from under a line.
 *
 * Why two layers rather than one that moves:
 *
 *   · One layer sliding sideways is just a shape moving. Two at different
 *     speeds and opposite directions read as depth — one bank in front of the
 *     other — which is what makes it look like cloud rather than a decal.
 *   · It is also what keeps the edge opaque. Each layer is a complete path:
 *     bumps on top of a flat bar that spans the whole width. The front layer's
 *     bar covers the bottom at every offset, so no matter how far the layers
 *     travel, the join itself never opens up and leaks the section's own
 *     colour through. Only the bumps above the bar move.
 *
 * `tint` can give the back bank a different shade, but it is off by default
 * and nothing passes it: a second cream a shade from the first is the exact
 * mismatch that made the hero illustration look like a panel laid over the
 * page. One colour, and the movement reads from the silhouette changing.
 *
 * Each layer is 150% of the width and starts centred, so a layer can travel
 * its full amplitude without ever pulling its end into view.
 */

const clamp01 = (v: number) => Math.min(Math.max(v, 0), 1);

/** How far each bank travels across the whole pass, in px. */
const BACK = 150;
const FRONT = -190;

export function CloudDrift({
  fill = '#FFFFFF',
  tint,
  side = 'bottom',
  className = 'h-[90px] sm:h-[150px] lg:h-[190px]',
}: {
  fill?: string;
  /** Optional different shade for the back bank. Defaults to `fill` — see above. */
  tint?: string;
  /** 'bottom': bumps rise from the section's floor, and `fill` is the colour
   *  of the band BELOW. 'top': the edge hangs from the ceiling with the bumps
   *  pointing down, and `fill` is the colour of the band ABOVE. */
  side?: 'top' | 'bottom';
  className?: string;
}) {
  const top = side === 'top';
  const wrap = useRef<HTMLDivElement>(null);
  const backRef = useRef<HTMLDivElement>(null);
  const frontRef = useRef<HTMLDivElement>(null);

  const live = useRef(false);
  const loop = useRef(0);
  const still = useRef(false);
  const last = useRef(-1);

  const render = useCallback(() => {
    loop.current = live.current ? requestAnimationFrame(render) : 0;

    const el = wrap.current;
    const back = backRef.current;
    const front = frontRef.current;
    if (!el || !back || !front) return;

    const vh = window.innerHeight;
    const r = el.getBoundingClientRect();

    /* 0 as the edge comes up from below the fold, 1 once it has gone off the
       top. Measured on the edge itself rather than on the section, so the
       travel is the same whether the section above it is one screen tall or
       four. */
    const p = clamp01((vh - r.top) / (vh + r.height));

    // Skip the write when nothing moved a whole pixel — this runs every frame.
    const key = Math.round(p * 600);
    if (key === last.current) return;
    last.current = key;

    const amount = still.current ? 0.5 : p; // reduced motion: parked mid-travel
    back.style.transform = `translate3d(${(amount * BACK - BACK / 2).toFixed(1)}px, 0, 0)`;
    front.style.transform = `translate3d(${(amount * FRONT - FRONT / 2).toFixed(1)}px, 0, 0)`;
  }, []);

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;

    const calm = window.matchMedia('(prefers-reduced-motion: reduce)');
    const readCalm = () => { still.current = calm.matches; last.current = -1; };
    readCalm();
    calm.addEventListener('change', readCalm);

    const start = () => {
      if (live.current || still.current) return;
      live.current = true;
      loop.current = requestAnimationFrame(render);
    };
    const stop = () => {
      live.current = false;
      if (loop.current) cancelAnimationFrame(loop.current);
      loop.current = 0;
    };

    /* Only runs while the edge is near the viewport. A rAF loop that never
       stops is the one thing that would make this cost anything. */
    const seen = new IntersectionObserver(
      ([e]) => (e.isIntersecting ? start() : stop()),
      { rootMargin: '40% 0px' },
    );
    seen.observe(el);

    render(); // paint once, so it is never at its untransformed position

    return () => {
      calm.removeEventListener('change', readCalm);
      seen.disconnect();
      stop();
    };
  }, [render]);

  return (
    <div
      ref={wrap}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-x-0 overflow-hidden ${
        top ? 'top-0' : 'bottom-0'
      } ${className}`}
    >
      {/* The back bank is deliberately SHORTER, not just tinted. Two banks of
          the same height sit bump-on-bump: wherever one has a valley the
          other fills it, and the union is close to a straight line — which is
          what the first attempt looked like. At about two thirds the height
          its bumps only ever show through the front bank's valleys, so the
          scallop stays and the movement is visible as cloud passing behind
          cloud.

          -12% either side, not -25%: each layer is stretched to its box by
          `preserveAspectRatio="none"`, so the wider the layer the flatter the
          bumps. 124% leaves 12% of overhang per side, which is 170px at
          1440 — comfortably more than the 95px either bank ever travels, so
          no end is ever pulled into view. */}
      <div
        ref={backRef}
        className={`absolute inset-x-[-12%] h-[68%] will-change-transform ${top ? 'top-0' : 'bottom-0'}`}
      >
        <CloudEdge fill={tint ?? fill} flip={top} className="h-full" />
      </div>
      <div
        ref={frontRef}
        className={`absolute inset-x-[-12%] h-full will-change-transform ${top ? 'top-0' : 'bottom-0'}`}
      >
        <CloudEdge fill={fill} flip={top} className="h-full" />
      </div>
    </div>
  );
}
