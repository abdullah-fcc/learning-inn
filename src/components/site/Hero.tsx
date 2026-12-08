'use client';

import { useCallback, useEffect, useRef } from 'react';
import Link from 'next/link';
import { CARD_SKINS } from './ui';
import { HeroScene } from './HeroScene';
import { Cloud } from './art';
import { IconChevronDown } from '../icons';
import { programmes } from '@/lib/site';

/* Card colours cycle the way the reference's deck does. The first stays brick
   orange so the stack reads as the hero card carrying on, not a new element. */
const SKINS = CARD_SKINS;

/* Only two beats are pinned to one spot. Everything after is the page scrolling
   normally.

   The reference parks its hero card below where it belongs and gives the climb
   back twice that much scroll, so the card drifts up at half the speed of the
   page — measured off the live site, 427px of card for 854px of scroll. Hold
   these two at 1:2 and the drift stays at half speed.

   It parks a round 50svh down. We park a little higher because our card is the
   taller shape and its title sits lower in it: 42svh is what puts the title and
   the age chip above the fold, and above the mobile call bar, which is the
   whole point of letting the card show at all. */
const PEEK_SVH = 42;    // how far below its resting place the card waits
const TRAVEL_VH = 84;   // the climb back up, at half the page's speed
const FLIP_VH = 45;     // it turns over, standing still

/* On a phone the peek is measured off the CARD, not the window: show this
   much of its height and hide the rest. A fraction of the window parks the
   card by a distance that has nothing to do with where its title sits, so on
   a short handset the cut landed mid-sentence and on a tall one the card
   swallowed the illustration. Because the card's content is centred in it,
   0.49 lands the cut about 13px under the age chip at every size — title and
   chip whole, the paragraph not yet started, which is what the reference
   shows above the fold. */
const PEEK_SHOW = 0.49;

/* The flip is desktop-only. Edge-on, a 3D Y-rotation is a one-pixel sliver,
   and at phone width that sliver is the only thing on the screen — the
   illustration has already scrolled past and the cream field behind it is
   empty. It read as the page breaking. Narrow screens get the climb and then
   the column, handed over on the same frame with nothing rotating.

   The spacer below is the scroll these beats are worth, and it is written in
   CSS rather than from these numbers: h-[84svh] sm:h-[129svh]. Change either
   figure here and change the spacer to match. */

/* How much of the hang the narrow layout gets. A card tilted 11 degrees is
   about 42px wider than its own box on each side; at 390px that is well past
   the gutter, so the cards ran off the screen and their titles were clipped.
   At roughly a third the angle the swing fits inside the margin. */
const HANG_AMP_NARROW = 0.35;

/* ---- The hang ---------------------------------------------------------
   The first card never moves. Every card after it starts life hidden exactly
   behind the one above — same size, same place, lower in the stack — and
   slides straight DOWN out from under it to hang off its bottom edge, tucked
   under by HANG_LAP. The column grows downward, card by card, and the whole
   thing is in normal flow: nothing is pinned, so the page just scrolls.

   A card makes that drop as its own slot rises through the lower part of the
   window. The drop (a card's height less the tuck, ~406px) is longer than the
   scroll it is given (HANG_FROM to HANG_TO, ~241px), which is the point: the
   card gains on the page and visibly travels DOWN the screen while you scroll
   down, instead of being carried along with everything else.

   The drops accumulate, which is what keeps the pile honest. A card sits one
   slot higher for every card above it that has not dropped yet, so before any
   of them move they are all stacked behind the first one — and a card still
   waiting its turn rides down with whichever card is currently dropping,
   staying hidden behind it. Offsetting each card by a single slot instead
   would leave the ones further down poking out below the first card.

   The windows are sized so they never overlap: a card is fully hung about
   165px of scroll before the next one starts, and the first of them does not
   begin until well after the flip has handed over. */
const HANG_LAP = 56;      // px of each card left tucked under the one above
const HANG_FROM = 0.70;   // slot top at this much of the window: still hidden
const HANG_TO = 0.42;     // slot top at this much: fully hung
/* The angles are the reference's own resting tilts, read off its deck: loose
   enough that the cards read as hung rather than stacked by hand. The first is
   square because the flip lands on it and has to match.

   They set the tuck as much as HANG_LAP does. At 11 degrees the bottom edge of
   a card swings about 23px up or down across the width of the title below it,
   so the tuck has to stay well clear of where that title starts — 56px leaves
   the worst corner about 16px of room. */
const HANG_ROT = [0, -11, 7, -3.8, 5, -5];    // degrees, how each card hangs
const HANG_X = [0, 12, -14, 10, -8, 13];      // px, so the column is not a ruler

/* ---- Springs ----------------------------------------------------------
   The reference re-aims a GSAP `elastic.out(1, 0.5)` tween on every scroll
   event, so nothing it moves ever tracks the wheel exactly: values run past
   where they are headed and ring back. A second-order spring draws that same
   curve — about 18% past the mark a quarter-second in — and, unlike a tween,
   accepts a new target every frame without restarting. It is also what makes a
   dropped card read as hung rather than placed: it falls, overshoots, swings
   back.

   Each of the reference's three eases becomes one of these. `w` is the natural
   frequency in rad/s, `z` the damping ratio. */
type Tuning = { w: number; z: number };

const SPRUNG: Record<'drop' | 'lean' | 'knock', Tuning> = {
  drop: { w: 14.35, z: 0.48 },    // elastic.out(1, 0.5),   duration 1
  lean: { w: 10.5, z: 0.345 },    // elastic.out(2, 0.8),   duration 1.2
  knock: { w: 7.2, z: 0.55 },     // elastic.out(1.2, 0.8), duration 1.6
};

/* Reduced motion keeps the choreography and drops the spring: critically
   damped and stiff, so a card tracks the scroll without overshooting or
   ringing, and the knock on hover never happens. */
const STILL: Tuning = { w: 60, z: 1 };

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const clamp01 = (v: number) => Math.min(Math.max(v, 0), 1);
const smooth = (t: number) => t * t * (3 - 2 * t);

type Spring = { v: number; dv: number };
const spring = (): Spring => ({ v: 0, dv: 0 });

/** Semi-implicit Euler, sub-stepped so a dropped frame cannot blow it up. */
function advance(s: Spring, to: number, dt: number, k: Tuning) {
  let left = Math.min(dt, 0.05);
  while (left > 0) {
    const h = Math.min(left, 1 / 120);
    s.dv += (-(k.w * k.w) * (s.v - to) - 2 * k.z * k.w * s.dv) * h;
    s.v += s.dv * h;
    left -= h;
  }
}

const settled = (s: Spring, to: number) =>
  Math.abs(s.v - to) < 0.01 && Math.abs(s.dv) < 0.01;

/** Mirrors the --mx-* tokens in globals.css. Both must agree, or the flip and
 *  the first card of the column land in different places. */
function geometry() {
  const vh = window.innerHeight;
  const wide = window.innerWidth >= 640;
  const top = wide ? 96 : 80;
  const bottom = wide ? 0 : 20;
  const cardH = Math.min(vh * 0.62, 470);
  return { vh, wide, top, bottom, cardH, stageTop: top + (vh - top - bottom - cardH) / 2 };
}

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const flipRef = useRef<HTMLDivElement>(null);
  const deckRef = useRef<HTMLDivElement>(null);

  /* One ref per nested wrapper, so each can carry its own spring instead of
     one combined number: the slot that drops, the one the pointer knocks
     about, and the card face that holds its hanging angle. */
  const dropRef = useRef<(HTMLElement | null)[]>([]);
  const knockRef = useRef<(HTMLElement | null)[]>([]);
  const leanRef = useRef<(HTMLElement | null)[]>([]);

  const springs = useRef(
    programmes.map(() => ({
      x: spring(), y: spring(), lean: spring(), kx: spring(), ky: spring(),
    })),
  );

  const pointer = useRef({ x: 0, y: 0, t: 0, sx: 0, sy: 0 });
  const shade = useRef<number[]>([]);

  const loop = useRef(0);
  const clock = useRef(0);
  const live = useRef(false);
  const stiff = useRef(false);
  const pointerFrame = useRef(0);

  /* ---- One loop, one read of the scroll ----
     The beats and the column are driven from the same frame. They used to be
     two rAF callbacks — scroll scheduled one, the springs ran the other — so on
     a fast scroll the flip could be painted from one scroll position while the
     cards were painted from the next. That tearing is what showed as a flicker
     at the hand-off. Reading the scroll once and writing everything from it
     cannot tear.

     Nothing listens for scroll or resize: the loop recomputes the geometry
     every frame and stops itself once the hero is well off screen. */
  const render = useCallback((now: number) => {
    loop.current = live.current ? requestAnimationFrame(render) : 0;

    const section = sectionRef.current;
    const flip = flipRef.current;
    const deck = deckRef.current;
    const head = dropRef.current[0];
    const next = dropRef.current[1];
    if (!section || !flip || !deck || !head || !next) return;

    // Zero is safe: the springs simply do not advance on a frame with no time.
    const dt = clock.current ? Math.max(0, (now - clock.current) / 1000) : 1 / 60;
    clock.current = now;

    const { vh, wide, bottom, cardH, stageTop } = geometry();

    /* Narrow screens have no flip beat at all, so the section is worth the
       climb and nothing more. `split` then lands on 1 and the second beat is
       a single instant at the end rather than a stretch of scroll. */
    const beatsVh = TRAVEL_VH + (wide ? FLIP_VH : 0);
    const beatPx = (beatsVh / 100) * vh;

    // How far into the section we are, and one progress value for both beats.
    const past = -section.getBoundingClientRect().top;
    const prog = clamp01(past / beatPx);
    const split = TRAVEL_VH / beatsVh;
    const travel = clamp01(prog / split);
    const turn = split < 1 ? clamp01((prog - split) / (1 - split)) : (prog >= 1 ? 1 : 0);

    /* ---- Beat 1: the card climbs into place ----
       It is the column's size from the first frame to the last — nothing
       grows. At rest it waits PEEK_SVH below the spot the column starts at, so
       its top shows above the bottom edge and the rest hangs off screen, the
       way the reference's hero card does. The scene scrolls away in normal
       flow while the card climbs the rest of the way.

       Linear, because that is what the reference scrubs: an eased climb reads
       as the card chasing the scroll rather than drifting against it. The one
       liberty is `over` — the card runs a little past its mark around the
       middle and comes back DOWN into it, so the last thing before the flip is
       the card settling rather than stopping dead. */
    const rest = (vh - bottom - cardH) - stageTop;   // level with the column
    /* At rest the card's top sits at stageTop, so parking it `peek` lower
       leaves `vh - stageTop - peek` of it on screen. Wide screens park by a
       slice of the window, as the reference does; narrow ones solve for the
       slice of the CARD they want to show. */
    const peek = wide
      ? (PEEK_SVH / 100) * vh
      : Math.max(0, vh - stageTop - cardH * PEEK_SHOW);
    const begin = rest - peek;                       // waiting, mostly off screen
    const over = 34 * Math.sin(Math.PI * clamp01((travel - 0.25) / 0.75));
    const lift = lerp(begin, rest, travel) + over;

    /* ---- Beat 2: the flip ----
       Standing perfectly still. Nothing moves but the Y rotation, eased at
       both ends. */
    flip.style.transform =
      `translate3d(0, ${-lift}px, 0) rotateY(${180 * smooth(turn)}deg)`;

    /* ---- The hand-off ----
       The sticky layer is pinned inside a wrapper that ends exactly when the
       flip does, so the pin releases on the same frame — and the column below
       is pulled up by just enough that its first card is already sitting where
       the flip lands. The two swap with nothing moving, and from there the
       column is ordinary page content.

       Until then the column is held hidden, because its negative margin puts
       it over the hero where it would otherwise show through. */
    const done = prog >= 1;
    flip.style.opacity = done ? '0' : '1';
    flip.style.visibility = done ? 'hidden' : 'visible';

    // Only once the card is past edge-on and its back face is the one facing
    // us — showing the column any earlier puts it beside the turning card.
    const show = clamp01((turn - 0.5) / 0.5);
    deck.style.opacity = String(done ? 1 : smooth(show));
    deck.style.visibility = show > 0 ? 'visible' : 'hidden';

    /* ---- The hang ----
       The gap between slots comes from the DOM rather than from the token, so
       the drop distance can never disagree with where the cards actually sit. */
    const step = next.offsetTop - head.offsetTop;
    const from = vh * HANG_FROM;
    const to = vh * HANG_TO;
    /* Read once, before a single transform is written. Reading it per card,
       interleaved with the writes below, forces the browser to re-run layout
       six times a frame. */
    const deckTop = deck.getBoundingClientRect().top;

    const calm = stiff.current;
    const dropK = calm ? STILL : SPRUNG.drop;
    const leanK = calm ? STILL : SPRUNG.lean;
    const knockK = calm ? STILL : SPRUNG.knock;
    const n = programmes.length;
    const amp = wide ? 1 : HANG_AMP_NARROW;
    let moving = false;

    /* Each card is short of its slot by one gap for every card above it that
       has not come out yet — its own included — so `owed` runs down the column
       accumulating what is still to drop. */
    let owed = 0;

    for (let i = 0; i < n; i++) {
      const s = springs.current[i];

      // How far this card has come out from under the one above it.
      const slot = deckTop + i * step;
      const d = i === 0 ? 1 : clamp01((slot - from) / (to - from));
      owed += d - 1;

      const yTo = owed * step;                    // -step each (hidden) → 0 (hung)
      const xTo = HANG_X[i % HANG_X.length] * d * amp;
      const leanTo = HANG_ROT[i % HANG_ROT.length] * d * amp;

      const atRest =
        settled(s.y, yTo) && settled(s.x, xTo) && settled(s.lean, leanTo) &&
        settled(s.kx, 0) && settled(s.ky, 0);
      if (atRest) continue;
      moving = true;

      advance(s.y, yTo, dt, dropK);
      advance(s.x, xTo, dt, dropK);
      advance(s.lean, leanTo, dt, leanK);
      advance(s.kx, 0, dt, knockK);
      advance(s.ky, 0, dt, knockK);

      const a = dropRef.current[i];
      const b = knockRef.current[i];
      const c = leanRef.current[i];
      if (a) a.style.transform = `translate3d(${s.x.v.toFixed(2)}px, ${s.y.v.toFixed(2)}px, 0)`;
      if (b) b.style.transform = `translate3d(${s.kx.v.toFixed(2)}px, ${s.ky.v.toFixed(2)}px, 0)`;
      if (c) {
        c.style.transform = `rotate(${s.lean.v.toFixed(3)}deg)`;
        /* A box-shadow change repaints a big blurred area, so it is written
           only when it actually moves a step — not on every frame. */
        const sh = Math.round(d * 20) / 100;
        if (shade.current[i] !== sh) {
          shade.current[i] = sh;
          c.style.setProperty('--sh', String(sh));
        }
      }
    }

    if (!moving) clock.current = 0;   // next frame starts from a clean step
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const calm = window.matchMedia('(prefers-reduced-motion: reduce)');
    const readCalm = () => { stiff.current = calm.matches; };
    readCalm();
    calm.addEventListener('change', readCalm);

    const begin = () => {
      if (live.current) return;
      live.current = true;
      clock.current = 0;
      loop.current = requestAnimationFrame(render);
    };
    const halt = () => {
      live.current = false;
      if (loop.current) cancelAnimationFrame(loop.current);
      loop.current = 0;
    };

    const seen = new IntersectionObserver(
      ([e]) => (e.isIntersecting ? begin() : halt()),
      { rootMargin: '20% 0px' },
    );
    seen.observe(section);

    /* One frame painted synchronously, so the card is already at its peek on
       the very first paint instead of flashing in at its untransformed spot. */
    render(performance.now());

    return () => {
      calm.removeEventListener('change', readCalm);
      seen.disconnect();
      halt();
    };
  }, [render]);

  /* ---- Pointer parallax on the illustration ---- */
  const onPointerMove = useCallback((e: React.PointerEvent<HTMLElement>) => {
    const stage = stageRef.current;
    if (!stage || pointerFrame.current) return;
    const { clientX, clientY } = e;
    pointerFrame.current = requestAnimationFrame(() => {
      pointerFrame.current = 0;
      const r = stage.getBoundingClientRect();
      const mx = Math.max(-1, Math.min(1, ((clientX - r.left) / r.width) * 2 - 1));
      const my = Math.max(-1, Math.min(1, ((clientY - r.top) / r.height) * 2 - 1));
      const svg = stage.querySelector<SVGSVGElement>('#hero-svg');
      if (!svg) return;
      svg.style.setProperty('--mx', String(mx));
      svg.style.setProperty('--my', String(my));
      svg.style.setProperty('--px', String(Math.max(-1, Math.min(1, mx * 1.6))));
      svg.style.setProperty('--py', String(Math.max(-1, Math.min(1, my * 1.6))));
    });
  }, []);

  const resetParallax = useCallback(() => {
    const svg = stageRef.current?.querySelector<SVGSVGElement>('#hero-svg');
    if (!svg) return;
    for (const k of ['--mx', '--my', '--px', '--py']) svg.style.setProperty(k, '0');
  }, []);

  useEffect(() => () => { if (pointerFrame.current) cancelAnimationFrame(pointerFrame.current); }, []);

  /* ---- The knock ----
     Tracked across the whole column so a card entered at speed knows how fast
     the pointer was going when it got there. */
  const trackPointer = useCallback((e: React.PointerEvent<HTMLElement>) => {
    const p = pointer.current;
    const dt = e.timeStamp - p.t;
    if (p.t && dt > 0) {
      // Per-frame pixels, which is the unit the reference's kick is scaled in.
      p.sx = ((e.clientX - p.x) / dt) * 16;
      p.sy = ((e.clientY - p.y) / dt) * 16;
    }
    p.x = e.clientX; p.y = e.clientY; p.t = e.timeStamp;
  }, []);

  /* A card entered at speed is knocked the way the pointer came from and
     springs back — `-0.3 * speed * 10` in the reference, capped here so a
     flung cursor cannot throw a card across the screen. */
  const knock = useCallback((i: number) => () => {
    if (stiff.current) return;
    const kick = (v: number) => Math.max(-70, Math.min(70, -3 * v));
    const s = springs.current[i];
    s.kx.v = kick(pointer.current.sx); s.kx.dv = 0;
    s.ky.v = kick(pointer.current.sy); s.ky.dv = 0;
    if (!live.current) return;
    if (!loop.current) { clock.current = 0; loop.current = requestAnimationFrame(render); }
  }, [render]);

  const first = programmes[0];
  const firstSkin = SKINS[0];
  const total = programmes.length;

  /* One slot is a card height less the tuck. The column is the first card plus
     a slot for every card after it. Both are written in the same token the
     cards are sized from, so they cannot drift apart. */
  const slot = `(var(--mx-card-h) - ${HANG_LAP}px)`;

  return (
    <section
      ref={sectionRef}
      className="relative bg-mx-cream [overflow-x:clip]"
      aria-label="Learning Inn programmes"
    >
      {/* The two pinned beats live in their own wrapper, which is what lets the
          pin release the moment the flip ends instead of holding for the whole
          section. */}
      <div className="relative">
        {/* The illustration sits in normal flow, so it simply scrolls away.
            No fade, no transform. */}
        <div
          ref={stageRef}
          onPointerMove={onPointerMove}
          onPointerLeave={resetParallax}
          className="relative h-[100svh] overflow-hidden"
        >
          <HeroScene />
        </div>

        <div className="pointer-events-none sticky top-0 z-0 -mt-[100svh] h-[100svh]">
          <div className="absolute inset-x-0 bottom-0 px-5 pb-[var(--mx-bot-inset)] sm:px-8">
            <div className="relative mx-auto w-full max-w-[380px]" style={{ perspective: '1600px' }}>
              {/* The flipping card. Both faces carry the full first programme —
                  not a stripped-down hero shape — and the back is identical to
                  the first card of the column, so the hand-off is invisible. */}
              <div
                ref={flipRef}
                className="pointer-events-auto relative w-full"
                style={{
                  height: 'var(--mx-card-h)',
                  transformStyle: 'preserve-3d',
                  willChange: 'transform',
                }}
              >
                <Link
                  href={first.href}
                  className={`absolute inset-0 flex flex-col items-center justify-center gap-4 rounded-[26px] px-7 py-9 text-center ${firstSkin.face}`}
                  style={{
                    backfaceVisibility: 'hidden',
                    WebkitBackfaceVisibility: 'hidden',
                    transform: 'translateZ(1px)',
                    boxShadow: '0 14px 34px rgba(27,35,80,.20)',
                  }}
                >
                  <span className={`mx-card-title block text-[32px] sm:text-[44px] ${firstSkin.title}`}>
                    {first.title}
                  </span>
                  <span className="mx inline-block rounded-md bg-white px-3.5 py-1.5 text-[12px] font-semibold uppercase tracking-wider text-mx-navy">
                    {first.ageChip}
                  </span>
                  <span className={`mx block max-w-[30ch] text-[14px] font-medium leading-relaxed sm:text-[15px] ${firstSkin.body}`}>
                    {first.line}
                  </span>
                  <span className="mt-1 grid h-12 w-12 place-items-center rounded-full border-2 border-white/70 text-white">
                    <IconChevronDown size={18} />
                  </span>
                </Link>

                <article
                  className={`absolute inset-0 flex flex-col items-center justify-center gap-4 rounded-[26px] px-7 py-9 text-center ${firstSkin.face}`}
                  style={{
                    backfaceVisibility: 'hidden',
                    WebkitBackfaceVisibility: 'hidden',
                    transform: 'rotateY(180deg) translateZ(1px)',
                    boxShadow: '0 14px 34px rgba(27,35,80,.20)',
                  }}
                >
                  <h2 className={`mx-card-title text-[32px] sm:text-[44px] ${firstSkin.title}`}>
                    {first.title}
                  </h2>
                  <span className="mx inline-block rounded-md bg-white px-3.5 py-1.5 text-[12px] font-semibold uppercase tracking-wider text-mx-navy">
                    {first.ageChip}
                  </span>
                  <p className={`mx max-w-[30ch] text-[14px] font-medium leading-relaxed sm:text-[15px] ${firstSkin.body}`}>
                    {first.line}
                  </p>
                  <span className="mt-1 grid h-12 w-12 place-items-center rounded-full border-2 border-white/70 text-white">
                    <IconChevronDown size={18} />
                  </span>
                </article>
              </div>
            </div>
          </div>
        </div>

        {/* The scroll the beats are worth. The wrapper ends here, and so does
            the pin. Narrow screens pay for the climb only — there is no flip
            to scroll through. 84 is TRAVEL_VH; 129 is
            TRAVEL_VH + FLIP_VH. */}
        <div aria-hidden="true" className="h-[84svh] sm:h-[129svh]" />
      </div>

      {/* ---- The hanging column ----
          Ordinary page content, pulled up by exactly the distance that puts its
          first card where the flip lands. Nothing holds it on screen: scrolling
          moves down the column the way it moves down anything else, while each
          card in turn drops out from under the one above. */}
      <div
        ref={deckRef}
        className="relative z-10 px-5 pb-16 sm:px-8 sm:pb-24"
        style={{
          marginTop: 'calc(var(--mx-stage-top) - 100svh)',
          opacity: 0,
          visibility: 'hidden',
        }}
      >
        {/* Soft clouds down the length of the column, behind the cards. */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          <Cloud fill="#FFFFFF" className="mx-cloud-l absolute left-[-5%] top-[3%] w-[220px] lg:w-[300px]" />
          <Cloud fill="#FFFFFF" className="mx-cloud-r absolute right-[-5%] top-[34%] w-[240px] lg:w-[320px]" />
          <Cloud fill="#FFFFFF" className="mx-cloud-l absolute left-[-4%] top-[68%] w-[200px] lg:w-[280px]" />
        </div>

        <ul
          onPointerMove={trackPointer}
          className="relative mx-auto w-full max-w-[380px]"
          style={{ height: `calc(var(--mx-card-h) + ${total - 1} * ${slot})` }}
        >
          {programmes.map((prog, i) => {
            const skin = SKINS[i % SKINS.length];
            return (
              <li
                key={prog.slug}
                ref={(el) => { dropRef.current[i] = el; }}
                className="absolute inset-x-0"
                style={{
                  // First card on top, so every card after it tucks UNDER the
                  // one above and reads as hanging off it.
                  zIndex: total - i,
                  top: `calc(${i} * ${slot})`,
                  height: 'var(--mx-card-h)',
                  willChange: 'transform',
                }}
              >
                <div
                  ref={(el) => { knockRef.current[i] = el; }}
                  onPointerEnter={knock(i)}
                  className="h-full"
                >
                  <article
                    ref={(el) => { leanRef.current[i] = el; }}
                    className={`flex h-full flex-col items-center justify-center gap-4 rounded-[26px] px-7 py-9 text-center ${skin.face}`}
                    /* --sh is driven by the drop: a card still stacked behind
                       another casts nothing, so the pile has one shadow rather
                       than six laid on top of each other. */
                    style={{ boxShadow: '0 14px 34px rgba(27,35,80,var(--sh,0))' }}
                  >
                    <h2 className={`mx-card-title text-[32px] sm:text-[44px] ${skin.title}`}>
                      {prog.title}
                    </h2>
                    <span className="mx inline-block rounded-md bg-white px-3.5 py-1.5 text-[12px] font-semibold uppercase tracking-wider text-mx-navy">
                      {prog.ageChip}
                    </span>
                    <p className={`mx max-w-[30ch] text-[14px] font-medium leading-relaxed sm:text-[15px] ${skin.body}`}>
                      {prog.line}
                    </p>
                    <Link
                      href={prog.href}
                      aria-label={`View ${prog.title}`}
                      className="mt-1 grid h-12 w-12 place-items-center rounded-full border-2 border-white/70 text-white transition hover:bg-white hover:text-mx-navy"
                    >
                      <IconChevronDown size={18} />
                    </Link>
                  </article>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
