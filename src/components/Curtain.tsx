'use client';

import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';

/**
 * Page transition, built the way maximatherapy.com builds its own.
 *
 * Theirs is drawn on a canvas, but the geometry is simple enough to do in CSS.
 * Two panels pivot about the BOTTOM CENTRE of the window: at 0° they stand
 * side by side and cover the screen, and as the angle opens they sweep apart
 * like a hand fan, uncovering the page from the middle outwards. Their blades
 * run `expo.inOut` and stop at 58° on a phone and 90° on a desktop; the
 * easing here is the CSS equivalent of that curve, and the blades go a little
 * past 90 so no corner is left showing at a wide aspect ratio.
 *
 * It is mounted in the ROOT layout rather than the variant's, because the
 * whole point is to survive the navigation — a curtain that lives inside the
 * page it is leaving unmounts halfway through and takes the reveal with it.
 * Nothing shows it except a deliberate `useCurtain().go()`, so ordinary links
 * anywhere on the site behave exactly as before.
 */

const CLOSE_MS = 700;
const OPEN_MS = 1100;
/* If the route never arrives — a blocked navigation, a failed chunk — the fan
   opens anyway rather than leaving the viewer staring at a covered screen. */
const RESCUE_MS = 2600;

type Phase = 'idle' | 'closing' | 'covered' | 'opening';

const CurtainCtx = createContext<{ go: (href: string) => void; busy: boolean }>({
  go: () => {},
  busy: false,
});

export const useCurtain = () => useContext(CurtainCtx);

export function CurtainProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [phase, setPhase] = useState<Phase>('idle');
  const target = useRef<string | null>(null);

  const go = useCallback((href: string) => {
    setPhase((p) => {
      if (p !== 'idle') return p;        // one transition at a time
      target.current = href;
      return 'closing';
    });
  }, []);

  // Covered, then navigate. Pushing before the cover lands shows the swap.
  useEffect(() => {
    if (phase !== 'closing') return;
    const t = setTimeout(() => {
      setPhase('covered');
      if (target.current) router.push(target.current);
    }, CLOSE_MS);
    return () => clearTimeout(t);
  }, [phase, router]);

  // The new route has rendered underneath — open up.
  useEffect(() => {
    if (phase === 'covered') setPhase('opening');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  useEffect(() => {
    if (phase === 'opening') {
      const t = setTimeout(() => { setPhase('idle'); target.current = null; }, OPEN_MS);
      return () => clearTimeout(t);
    }
    if (phase === 'covered') {
      const t = setTimeout(() => setPhase('opening'), RESCUE_MS);
      return () => clearTimeout(t);
    }
  }, [phase]);

  /* Open wide when idle or opening; shut when closing or covered. */
  const open = phase === 'idle' || phase === 'opening';
  const ms = phase === 'closing' ? CLOSE_MS : OPEN_MS;

  /* A blade is one window wide and two tall, hung so its pivot sits at the
     bottom centre of the screen: the left one pivots on its bottom-RIGHT
     corner, the right one on its bottom-LEFT. Side by side at 0° they cover
     everything. */
  const blade = (side: 'l' | 'r', angle: number, color: string, delay: number): React.CSSProperties => ({
    position: 'absolute',
    width: '100vw',
    height: '200vh',
    top: '-100vh',
    left: side === 'l' ? '-50vw' : '50vw',
    transformOrigin: side === 'l' ? '100% 100%' : '0% 100%',
    transform: `rotate(${side === 'l' ? -angle : angle}deg)`,
    background: color,
    transition: `transform ${ms}ms cubic-bezier(.87,0,.13,1) ${delay}ms`,
    willChange: 'transform',
  });

  const front = open ? 96 : 0;
  const back = open ? 96 : 0;

  return (
    <CurtainCtx.Provider value={{ go, busy: phase !== 'idle' }}>
      {children}
      <div
        aria-hidden="true"
        className="fixed inset-0 overflow-hidden"
        style={{
          zIndex: 120,
          pointerEvents: phase === 'idle' ? 'none' : 'auto',
          visibility: phase === 'idle' ? 'hidden' : 'visible',
          transition: `visibility 0ms linear ${phase === 'idle' ? OPEN_MS : 0}ms`,
        }}
      >
        {/* Two layers, the back one a beat behind, so the fan has some depth
            rather than reading as one flat shape. */}
        <span style={blade('l', back, 'var(--color-mx-brick)', open ? 0 : 60)} />
        <span style={blade('r', back, 'var(--color-mx-brick)', open ? 0 : 60)} />
        <span style={blade('l', front, 'var(--color-mx-sun)', open ? 90 : 0)} />
        <span style={blade('r', front, 'var(--color-mx-sun)', open ? 90 : 0)} />
      </div>
    </CurtainCtx.Provider>
  );
}

/** A link that closes the curtain, navigates, then opens it again. */
export function CurtainLink({
  href, className = '', children,
}: { href: string; className?: string; children: React.ReactNode }) {
  const { go } = useCurtain();
  return (
    <a
      href={href}
      className={className}
      onClick={(e) => {
        // Let modified clicks (new tab, download) behave normally.
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
        e.preventDefault();
        go(href);
      }}
    >
      {children}
    </a>
  );
}
