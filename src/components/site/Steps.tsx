'use client';

import { useCallback, useEffect, useRef } from 'react';
import { Shout, Btn, CARD_SKINS } from './ui';
import { Confetti } from './art';
import { waLink, waMessages } from '@/lib/site';

/* Each card is one strand of what the classes cover. Three trace straight back
   to approved copy — the programme answer in faq.json lists "IQ and analytical
   skills", "creative writing" and "Maths (concept building and problem
   solving)". The fourth, Future Lab, comes from the homepage mockup and its
   nav, and is NOT in site.json or the docs: it needs confirming before this
   page goes anywhere near launch. */
const STRANDS = [
  { n: '01', kicker: 'Cognitive skills', word: 'Think', body: 'Reasoning, memory and focus, practised through puzzles and patterns.' },
  { n: '02', kicker: 'Creative skills', word: 'Make', body: 'Stories, words and ideas of their own, written and said clearly.' },
  { n: '03', kicker: 'Problem solving', word: 'Solve', body: 'Real-world problems, worked out by hand.' },
  { n: '04', kicker: 'Future Lab · late 2027', word: 'Build', body: 'Coding, AI and robotics, and hands-on STEM kits.' },
];

/**
 * How a curious kid grows here — the whole panel travels sideways.
 *
 * Built to Main.dc.html's `li-hs-*` section. The thing that makes it work is
 * what sits in the track: the heading is not a column beside the cards, it is
 * the FIRST ITEM IN the track, so it scrolls away horizontally like everything
 * else and the cards arrive in its place. A closing panel ends the run.
 *
 * The mockup's own shape, reproduced:
 *
 *   .li-hs-wrap  height: 400vh        → the outer div, height set from the
 *                                       measured travel rather than guessed
 *   .li-hs-pin   sticky, 100vh,       → the panel
 *                justify-content:center
 *   .li-hs-track width:max-content,   → the track, translated by the loop
 *                padding: 0 8vw,
 *                translate3d(--li-hx)
 *   .li-hs-fill  scaleX(--li-hp)      → the progress bar under it
 *
 * Done with `position: sticky` and a rAF loop rather than the mockup's
 * runtime, to match how the rest of this page already drives scroll. Below
 * 768px none of it runs: the track is a native swipe row, exactly as the
 * mockup's unprefixed `.li-hs-track` rules leave it.
 */
export function Steps() {
  const outerRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const clipRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const fillRef = useRef<HTMLSpanElement>(null);

  const dist = useRef(0);
  const live = useRef(false);
  const loop = useRef(0);

  /** Re-measure the travel and set the scroll budget that pays for it. */
  const measure = useCallback(() => {
    const outer = outerRef.current;
    const panel = panelRef.current;
    const track = trackRef.current;
    if (!outer || !panel || !track) return;

    const wide = window.matchMedia('(min-width: 768px)').matches;
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!wide || calm) {
      dist.current = 0;
      outer.style.height = '';
      track.style.transform = '';
      return;
    }

    dist.current = Math.max(0, track.scrollWidth - panel.clientWidth);
    outer.style.height = `${panel.offsetHeight + dist.current}px`;
  }, []);

  const render = useCallback(() => {
    loop.current = live.current ? requestAnimationFrame(render) : 0;
    const outer = outerRef.current;
    const track = trackRef.current;
    if (!outer || !track) return;

    const d = dist.current;
    if (d <= 0) return;

    const past = -outer.getBoundingClientRect().top;
    const p = Math.min(Math.max(past / d, 0), 1);
    track.style.transform = `translate3d(${(-p * d).toFixed(2)}px, 0, 0)`;
    if (fillRef.current) fillRef.current.style.transform = `scaleX(${p.toFixed(4)})`;
  }, []);

  useEffect(() => {
    const outer = outerRef.current;
    if (!outer) return;

    measure();
    render();

    const start = () => {
      if (live.current) return;
      live.current = true;
      loop.current = requestAnimationFrame(render);
    };
    const stop = () => {
      live.current = false;
      if (loop.current) cancelAnimationFrame(loop.current);
      loop.current = 0;
    };

    const seen = new IntersectionObserver(
      ([e]) => (e.isIntersecting ? start() : stop()),
      { rootMargin: '20% 0px' },
    );
    seen.observe(outer);

    const onResize = () => { measure(); render(); };
    window.addEventListener('resize', onResize);
    document.fonts?.ready.then(onResize).catch(() => {});

    return () => {
      seen.disconnect();
      stop();
      window.removeEventListener('resize', onResize);
    };
  }, [measure, render]);

  return (
    <section id="how-they-grow" className="relative bg-mx-cream">
      <div ref={outerRef}>
        <div
          ref={panelRef}
          className="relative flex flex-col justify-center overflow-hidden py-16 sm:py-20 md:sticky md:top-0 md:h-[100svh] md:py-0"
        >
          <Confetti />

          {/* The scroller and the track have to be two elements. A box with
              `width: max-content` is exactly as wide as its content, so it has
              nothing to scroll — it overflows its PARENT instead. Below md the
              wrapper is that parent and scrolls natively; at md and up it goes
              transparent, the panel does the clipping, and the loop translates
              the track inside it. */}
          <div
            ref={clipRef}
            className="relative z-10 overflow-x-auto px-5 pb-2 [-ms-overflow-style:none] [scrollbar-width:none] md:overflow-visible md:px-0 md:pb-0 [&::-webkit-scrollbar]:hidden"
          >
          <div
            ref={trackRef}
            className="flex w-max items-stretch gap-7 sm:gap-9 md:px-[8vw]"
            style={{ willChange: 'transform' }}
          >
            {/* 1 — the heading, travelling with the rest */}
            <div className="flex w-[300px] shrink-0 flex-col justify-center sm:w-[480px] lg:w-[580px]">
              <p className="mx text-[13px] font-semibold uppercase tracking-[0.18em] text-mx-brick sm:text-[15px]">
                Think, make, solve, build
              </p>
              <Shout color="navy" className="mt-4">
                How a curious kid grows here
              </Shout>
              {/* Below md the track is a native swipe row — vertical scroll
                  moves nothing sideways — so the line has to say the true
                  thing for the device it is being read on. */}
              <p className="mx mt-6 max-w-[32ch] text-lg font-medium leading-relaxed text-mx-ink/75 sm:text-xl">
                <span className="md:hidden">Swipe sideways to meet all four.</span>
                <span className="hidden md:inline">Keep scrolling. This part moves sideways with you.</span>
              </p>
            </div>

            {/* 2 — the strands, on the hero deck's card */}
            {STRANDS.map((s, i) => {
              const skin = CARD_SKINS[i % CARD_SKINS.length];
              return (
                <article
                  key={s.n}
                  className={`flex w-[320px] shrink-0 flex-col items-center justify-center gap-4 rounded-[26px] px-7 py-9 text-center sm:w-[380px] ${skin.face}`}
                  style={{ minHeight: 'var(--mx-card-h)' }}
                >
                  <h3 className={`mx-card-title text-[32px] sm:text-[44px] ${skin.title}`}>
                    {s.word}
                  </h3>
                  <span className="mx inline-block rounded-md bg-white px-3.5 py-1.5 text-[12px] font-semibold uppercase tracking-wider text-mx-navy">
                    {s.kicker}
                  </span>
                  <p className={`mx max-w-[30ch] text-[14px] font-medium leading-relaxed sm:text-[15px] ${skin.body}`}>
                    {s.body}
                  </p>
                  <span className="mx-display mt-1 grid h-12 w-12 place-items-center rounded-full border-2 border-white/70 text-[16px] text-white">
                    {s.n}
                  </span>
                </article>
              );
            })}

            {/* 3 — the closing panel, where the mockup puts its end card */}
            <div
              className="flex w-[320px] shrink-0 flex-col items-center justify-center gap-5 rounded-[26px] border-[3px] border-mx-navy bg-white px-7 py-9 text-center sm:w-[380px]"
              style={{ minHeight: 'var(--mx-card-h)' }}
            >
              <h3 className="mx-card-title text-[30px] leading-[0.95] text-mx-navy sm:text-[38px]">
                Not sure where to start?
              </h3>
              <p className="mx max-w-[28ch] text-[15px] font-medium leading-relaxed text-mx-ink/75 sm:text-[16px]">
                Tell us your child&rsquo;s class and we will suggest the right programme.
              </p>
              <div className="mt-2">
                <Btn href={waLink(waMessages.assessment)} external event="whatsapp_click" arrow>
                  Book a diagnostic assessment
                </Btn>
              </div>
            </div>
          </div>
          </div>

          {/* The mockup's `li-hs-bar`: how far through the run you are. */}
          <div
            aria-hidden="true"
            className="relative z-10 mx-auto mt-8 hidden h-[5px] w-[min(40vw,360px)] overflow-hidden rounded-full bg-mx-navy/10 md:block"
          >
            <span
              ref={fillRef}
              className="block h-full w-full origin-left rounded-full bg-mx-brick"
              style={{ transform: 'scaleX(0)' }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
