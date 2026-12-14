import { Fragment } from 'react';
import Link from 'next/link';
import { Shell, Shout, Btn, Band, Photo, btnClass, BtnArrow, CARD_SKINS } from './ui';
import { Cloud, SunBurst, Kite, Caterpillar, ArchStack, Blob } from './art';
import { CloudDrift } from './CloudDrift';
import { Mascot } from './Mascot';
import { IconCheck, IconChevronDown } from '../icons';
import { waLink, waMessages } from '@/lib/site';

/* ======================================================================
   The inner-page kit.

   Home is bespoke — a pinned illustration, a card that flips, a deck that
   hangs. Nothing else on the site needs that, and copying it onto thirteen
   pages would make every one of them a minute long before the first fact.
   These are the pieces those pages are assembled from instead, in the same
   language: butter and cream bands, Lilita display, brick kicker, 26px cards,
   clouds in the gaps.

   One rule runs through all of it: a section whose content the client has not
   supplied yet does not get invented. It either does not render, or it renders
   as an <Ask>, which says plainly that the answer comes on WhatsApp. That is
   why several of these pages are shorter than docs/06 plans them.
   ====================================================================== */

/* ---------------------------------------------------------------- hero ---- */

/**
 * The top of every page except Home.
 *
 * Deliberately NOT a 100svh stage: a parent who has clicked through to a
 * programme page wants the first fact above the fold, not a second curtain to
 * scroll past. It is a band deep enough to feel like an opening and no deeper,
 * with the fixed header's height added as top padding so the kicker never
 * starts underneath the nav pill.
 */
/**
 * Wraps each word of a title in its own span so `.mx-jump` can stagger them.
 *
 * Only splits a plain string. A title passed as JSX (a <br />, a coloured
 * span) comes through untouched and simply does not animate — better than
 * trying to walk an arbitrary node tree and getting the spacing wrong.
 *
 * The space between words is a real text node OUTSIDE the spans. It cannot
 * go inside one: an inline-block trims its own trailing whitespace, so a
 * space tucked at the end of each word silently vanished and the headline
 * rendered as AITCHISONENTRANCETESTPREPARATION. Keeping it between the spans
 * also lets the browser break the line wherever it needs to.
 */
function JumpWords({ children, step = 70 }: { children: React.ReactNode; step?: number }) {
  if (typeof children !== 'string') return <>{children}</>;
  const words = children.split(' ');
  return (
    <>
      {words.map((w, i) => (
        <Fragment key={`${w}-${i}`}>
          <span style={{ animationDelay: `${i * step}ms` }}>{w}</span>
          {i < words.length - 1 ? ' ' : ''}
        </Fragment>
      ))}
    </>
  );
}

export function PageHero({
  kicker, title, intro, actions, tone = 'butter', art = 0, aside, children,
}: {
  kicker?: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  actions?: React.ReactNode;
  tone?: 'butter' | 'cream';
  /** Which of the three art arrangements to use. Set per page so thirteen
   *  heroes are not the same kite in the same place. */
  art?: 0 | 1 | 2;
  /** Replaces the art column entirely. Pass `null` for a full-width hero. */
  aside?: React.ReactNode | null;
  children?: React.ReactNode;
}) {
  return (
    <section
      className={`relative overflow-hidden pb-14 pt-28 sm:pb-16 sm:pt-36 lg:pb-20 lg:pt-40 ${
        tone === 'butter' ? 'bg-mx-butter' : 'bg-mx-cream'
      }`}
    >
      {/* Only clouds, and only on the right. The <Confetti /> that used to be
          here scatters shapes from 6% of the width, which put a yellow square
          directly behind the kicker — the art has to stay out of the column
          the type is in. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <Cloud fill="#FFFFFF" className="mx-cloud-r absolute right-[-3%] top-[8%] w-[220px] opacity-95 sm:w-[300px] lg:w-[360px]" />
        <Cloud fill="#FFFFFF" className="mx-cloud-l absolute bottom-[-8%] left-[-7%] hidden w-[260px] opacity-60 lg:block" />
      </div>

      <Shell className="relative">
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-12">
          <div>
            {kicker && (
              <p className="mx text-[13px] font-semibold uppercase tracking-[0.18em] text-mx-brick sm:text-[15px]">
                {kicker}
              </p>
            )}
            {/* The cap belongs on the heading, not on a wrapper shared with the
                kicker: at 20ch of 15px text the kicker wrapped after two words
                while the 74px heading broke onto three lines. In `ch` of its
                own display face this is about two lines of title. */}
            <Shout as="h1" color="navy" className={`mx-jump max-w-[15ch] ${kicker ? 'mt-4' : ''}`}>
              <JumpWords>{title}</JumpWords>
            </Shout>

            {intro && (
              <p className="mx mt-6 max-w-[44ch] text-lg font-medium leading-relaxed text-mx-ink/75 sm:text-xl">
                {intro}
              </p>
            )}

            {actions && <div className="mt-9 flex flex-wrap items-center gap-3">{actions}</div>}
            {children}
          </div>

          {/* The art column. Hidden below lg — on a phone it would push the
              first fact a screen further down for no information. */}
          {aside === undefined ? <HeroArt variant={art} /> : aside}
        </div>
      </Shell>
    </section>
  );
}

/** The right-hand cluster: the site's own shapes, three arrangements. */
function HeroArt({ variant = 0 }: { variant?: 0 | 1 | 2 }) {
  return (
    <div aria-hidden="true" className="relative hidden h-[300px] lg:block">
      {variant === 0 && (
        <>
          <SunBurst className="mx-bob absolute right-[6%] top-0 w-[118px]" />
          <Kite className="absolute left-[18%] top-[6%] w-[96px] rotate-[8deg]" />
          <Caterpillar className="absolute bottom-[14%] left-[2%] w-[220px]" />
          <span className="absolute bottom-[6%] right-[14%] h-12 w-12 rotate-[18deg] rounded-xl bg-mx-lav/70" />
        </>
      )}

      {variant === 1 && (
        <>
          <ArchStack className="absolute bottom-0 left-[6%] w-[200px]" />
          <SunBurst className="mx-bob absolute left-[46%] top-[4%] w-[92px]" />
          <span className="absolute bottom-[18%] right-[20%] h-14 w-14 rotate-[12deg] rounded-2xl bg-mx-brick/80" />
          <span className="absolute right-[10%] top-[30%] h-10 w-10 rounded-full bg-mx-teal/60" />
        </>
      )}

      {variant === 2 && (
        <>
          <Blob className="absolute bottom-[-12%] right-[12%] w-[190px]" />
          <Kite className="absolute left-[8%] top-0 w-[88px] -rotate-[10deg]" />
          <span className="absolute bottom-[22%] left-[6%] h-12 w-12 rotate-[20deg] rounded-xl bg-mx-sun/80" />
          <span className="absolute left-[34%] top-[52%] h-8 w-8 rounded-full bg-mx-coral/70" />
        </>
      )}
    </div>
  );
}

/** The pair of buttons most pages open with. */
export function BookAndAsk({ message = waMessages.assessment, secondary }: {
  message?: string;
  secondary?: { href: string; label: string };
}) {
  return (
    <>
      <Btn href={waLink(message)} external event="whatsapp_click" size="lg" arrow>
        Book a diagnostic assessment
      </Btn>
      {secondary && (
        <Link href={secondary.href} className={btnClass('outline', 'lg')}>
          {secondary.label}
          <BtnArrow />
        </Link>
      )}
    </>
  );
}

/* ------------------------------------------------------------- heading ---- */

/** A section's own title block. Centred by default, as the home sections are. */
export function SectionHead({
  kicker, title, intro, align = 'center', color = 'navy',
}: {
  kicker?: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  align?: 'center' | 'left';
  color?: 'navy' | 'brick' | 'cream' | 'white';
}) {
  const centred = align === 'center';
  return (
    <div className={centred ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}>
      {kicker && (
        <p className="mx mb-3 text-[13px] font-semibold uppercase tracking-[0.16em] text-mx-brick">
          {kicker}
        </p>
      )}
      <Shout color={color} className="!text-[32px] sm:!text-[46px] lg:!text-[56px]">
        {title}
      </Shout>
      {intro && (
        <p
          className={`mx mt-5 max-w-xl text-base font-medium leading-relaxed sm:text-lg ${
            color === 'navy' || color === 'brick' ? 'text-mx-ink/75' : 'text-white/85'
          } ${centred ? 'mx-auto' : ''}`}
        >
          {intro}
        </p>
      )}
    </div>
  );
}

/* --------------------------------------------------------------- cards ---- */

/** The deck's card face, reused as a content tile. Same box as the home deck. */
export function ColourCard({
  skin = 0, title, chip, children, className = '',
}: {
  skin?: number;
  title: React.ReactNode;
  chip?: string;
  children?: React.ReactNode;
  className?: string;
}) {
  const s = CARD_SKINS[skin % CARD_SKINS.length];
  return (
    <article className={`flex flex-col gap-4 rounded-[26px] px-7 py-8 ${s.face} ${className}`}>
      <h3 className={`mx-card-title text-[26px] sm:text-[32px] ${s.title}`}>{title}</h3>
      {chip && (
        <span className="mx w-fit rounded-md bg-white px-3.5 py-1.5 text-[12px] font-semibold uppercase tracking-wider text-mx-navy">
          {chip}
        </span>
      )}
      {children && (
        <div className={`mx text-[15px] font-medium leading-relaxed ${s.body}`}>{children}</div>
      )}
    </article>
  );
}

/** White tile with a thick navy outline, for neutral information. */
export function PlainCard({
  title, children, className = '',
}: { title?: React.ReactNode; children: React.ReactNode; className?: string }) {
  return (
    <div className={`rounded-[26px] border-[3px] border-mx-navy/12 bg-white p-7 ${className}`}>
      {title && <h3 className="mx-card-title text-[24px] text-mx-navy sm:text-[28px]">{title}</h3>}
      {/* Links inside a card inherited the body colour and had no underline,
          so aitchison.edu.pk read as plain text. Same treatment as <Prose>. */}
      <div className="mx mt-3 text-[15px] font-medium leading-relaxed text-mx-ink/75
        [&_a:not(.mx-styled)]:font-semibold [&_a:not(.mx-styled)]:text-mx-brick [&_a:not(.mx-styled)]:underline [&_a:not(.mx-styled)]:underline-offset-2 hover:[&_a:not(.mx-styled)]:text-mx-navy">
        {children}
      </div>
    </div>
  );
}

/** A tick list, in the body face. */
export function Ticks({ items, tone = 'navy' }: { items: string[]; tone?: 'navy' | 'white' }) {
  return (
    <ul className="mx space-y-3">
      {items.map((t) => (
        <li key={t} className="flex gap-3 text-[15px] font-medium leading-relaxed sm:text-base">
          <span
            className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full ${
              tone === 'navy' ? 'bg-mx-brick text-white' : 'bg-white text-mx-brick'
            }`}
          >
            <IconCheck size={12} />
          </span>
          <span className={tone === 'navy' ? 'text-mx-ink/80' : 'text-white/90'}>{t}</span>
        </li>
      ))}
    </ul>
  );
}

/* --------------------------------------------------------------- steps ---- */

/** Numbered steps, in the display face, as the home deck numbers them. */
export function Numbered({ items }: { items: { title: string; body: string }[] }) {
  return (
    <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {items.map((s, i) => {
        const skin = CARD_SKINS[i % CARD_SKINS.length];
        return (
          <li key={s.title} className={`flex flex-col gap-4 rounded-[26px] px-6 py-7 ${skin.face}`}>
            <span className="mx-display grid h-11 w-11 place-items-center rounded-full border-2 border-white/70 text-[15px] text-white">
              {String(i + 1).padStart(2, '0')}
            </span>
            <h3 className={`mx-card-title text-[24px] sm:text-[28px] ${skin.title}`}>{s.title}</h3>
            <p className={`mx text-[15px] font-medium leading-relaxed ${skin.body}`}>{s.body}</p>
          </li>
        );
      })}
    </ol>
  );
}

/* ----------------------------------------------------------------- ask ---- */

/**
 * What goes where a fact is missing.
 *
 * Every page in docs/06 has at least one section the client has not filled in —
 * group sizes, batch dates, the subjects at O Level. Inventing them is not an
 * option and a blank space reads as a bug, so the section says what it does
 * not publish and gives the one action that gets the answer. It is also the
 * honest thing on a site whose whole funnel is a WhatsApp message.
 */
export function Ask({
  title, children, message = waMessages.general, label = 'Ask us on WhatsApp',
}: {
  title: React.ReactNode;
  children: React.ReactNode;
  message?: string;
  label?: string;
}) {
  return (
    <div className="rounded-[26px] border-[3px] border-dashed border-mx-navy/20 bg-mx-butter/60 px-7 py-8 text-center">
      <h3 className="mx-card-title text-[24px] text-mx-navy sm:text-[28px]">{title}</h3>
      <p className="mx mx-auto mt-3 max-w-[52ch] text-[15px] font-medium leading-relaxed text-mx-ink/70">
        {children}
      </p>
      <div className="mt-6">
        <Btn href={waLink(message)} external event="whatsapp_click" arrow>
          {label}
        </Btn>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- prose ---- */

/** Long-form body copy — the guide and the privacy policy. */
export function Prose({ children }: { children: React.ReactNode }) {
  return (
    <div
      className="mx mx-auto max-w-[68ch] text-[16px] font-medium leading-[1.75] text-mx-ink/80
        [&_a:not(.mx-styled)]:font-semibold [&_a:not(.mx-styled)]:text-mx-brick [&_a:not(.mx-styled)]:underline [&_a:not(.mx-styled)]:underline-offset-2 hover:[&_a:not(.mx-styled)]:text-mx-navy
        [&_h2]:mx-card-title [&_h2]:mt-12 [&_h2]:text-[26px] [&_h2]:text-mx-navy sm:[&_h2]:text-[32px]
        [&_h3]:mx-card-title [&_h3]:mt-9 [&_h3]:text-[20px] [&_h3]:text-mx-navy sm:[&_h3]:text-[24px]
        [&_li]:mt-2 [&_ol]:mt-4 [&_ol]:list-decimal [&_ol]:pl-6
        [&_p]:mt-4 [&_strong]:font-semibold [&_strong]:text-mx-navy
        [&_ul]:mt-4 [&_ul]:list-disc [&_ul]:pl-6"
    >
      {children}
    </div>
  );
}

/* ----------------------------------------------------------------- faq ---- */

/**
 * The page-level FAQ, in the white panel the home FAQ uses.
 *
 * Takes its questions rather than reading faq.json, so a programme page can
 * show only the five that belong to it. Built as <details> instead of the
 * home version's React state: these are server components, and a native
 * disclosure needs no client bundle to open.
 */
export function PageFaq({
  title = 'Questions parents ask', items, intro,
}: {
  title?: string;
  items: { q: string; a: React.ReactNode }[];
  intro?: React.ReactNode;
}) {
  if (items.length === 0) return null;
  return (
    <Band tone="cream" id="faq">
      <Shell>
        <div className="rounded-[40px] bg-white px-5 py-14 shadow-[0_18px_50px_rgba(27,35,80,.07)] sm:px-12 sm:py-20">
          <div className="mx-auto max-w-3xl">
            <SectionHead kicker="FAQ" title={title} intro={intro} />

            <div className="mt-12">
              {items.map((q) => (
                <details key={q.q} className="group border-b-2 border-mx-navy/10 last:border-0">
                  <summary className="mx flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-[17px] font-semibold text-mx-navy marker:content-[''] sm:text-[19px]">
                    {q.q}
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-mx-butter text-mx-brick transition group-open:rotate-180 group-open:bg-mx-brick group-open:text-white">
                      <IconChevronDown size={16} />
                    </span>
                  </summary>
                  <div className="mx max-w-[66ch] pb-6 text-[15px] font-medium leading-relaxed text-mx-ink/75 sm:text-base">
                    {q.a}
                  </div>
                </details>
              ))}
            </div>
          </div>
        </div>
      </Shell>
    </Band>
  );
}

/* --------------------------------------------------------------- split ---- */

/** Text one side, photo the other — the reference's workhorse row. */
export function Split({
  children, photo, flip = false, tone = 'cream',
}: {
  children: React.ReactNode;
  photo: { src: string; alt: string };
  flip?: boolean;
  tone?: 'cream' | 'butter' | 'white';
}) {
  return (
    <Band tone={tone}>
      <Shell>
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div className={flip ? 'lg:order-2' : ''}>{children}</div>
          <div className={flip ? 'lg:order-1' : ''}>
            <Photo
              src={photo.src}
              alt={photo.alt}
              className="aspect-[4/3] rounded-[30px] border-[5px] border-mx-navy"
            />
          </div>
        </div>
      </Shell>
    </Band>
  );
}

/* ---------------------------------------------------------- big hero ---- */

/**
 * The centred hero from the Aitchison page mock (6 Dec 2026).
 *
 * Different from `PageHero` on purpose, rather than another flag on it:
 * `PageHero` is a left-aligned band with an art column, built so a parent gets
 * the first fact above the fold on an ordinary inner page. This one is the
 * opposite trade — the headline IS the content, set as large as it will go,
 * centred, with nothing competing. It belongs on the pages worth a full
 * screen, which is the programme pages, not /privacy.
 *
 * The scalloped cloud edge at the bottom is why `fill` exists: it has to be
 * the colour of whatever section comes next, or the scallop reads as a shape
 * sitting on a line instead of as the join between two bands.
 */
export function BigHero({
  badge, title, intro, actions, fill = '#FFFFFF', tint, mascot = false,
}: {
  badge?: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  actions?: React.ReactNode;
  /** Must match the background of the section directly below. */
  fill?: string;
  /** The back cloud bank's shade. Defaults to `fill`, i.e. one flat colour. */
  tint?: string;
  /** Show the waving mascot in the bottom-left, peeking out of the clouds. */
  mascot?: boolean;
}) {
  return (
    /* Fills the screen the way the home hero does.
    
       It used to be a band of fixed padding, which is fine at laptop size and
       falls apart above it: on a 2400px window the headline sat crammed under
       the nav with a third of the viewport left empty below the cloud edge,
       because nothing in the section scaled with the screen. A minimum height
       in svh plus `justify-center` keeps the content on the middle of the
       screen at any size, and the clouds stay pinned to the floor.
       
       Not a hard 100svh: the section still has to be able to grow past the
       viewport when a long title wraps to four lines on a short laptop. */
    <section className="relative flex min-h-[88svh] flex-col justify-center overflow-hidden bg-mx-butter pt-28 sm:min-h-[92svh] sm:pt-32 lg:pt-36">
      {/* Bottom padding clears the cloud edge, which is up to 190px deep. */}
      <Shell className="relative z-20 pb-[115px] text-center sm:pb-[180px] lg:pb-[210px]">
        {badge && (
          <p className="mx mx-auto w-fit rounded-full bg-mx-sun px-6 py-2.5 text-[13px] font-bold uppercase tracking-[0.18em] text-mx-navy sm:text-[15px]">
            {badge}
          </p>
        )}

        <Shout
          as="h1"
          color="navy"
          /* One clamp from lg up, rather than more `!text-[…]` steps.
             
             Four !important font sizes on one element all have the same
             specificity, so which one wins comes down to the order Tailwind
             happens to emit them in — the xl and 2xl steps were being
             overridden by lg and a 2400px window still rendered 92px.
             
             The 15ch cap is gone, and that is what lets the type get this
             big. Capping the measure forced three short lines, and three
             lines of very large type is what runs out of vertical room — not
             the type size itself. Let the line run the width of the Shell and
             the same headline sets in two, so 144px at 1512 is actually
             SHORTER overall than the 108px version it replaced.
             
             `justify-center` does the placing, so the top padding only has to
             clear the fixed nav and the bottom only has to clear the cloud
             edge.
             
             One clamp across the whole range, not steps. What decides
             whether this fits is the LONGEST WORD — "PREPARATION" cannot
             wrap — and a stepped scale is at its worst exactly where a
             breakpoint starts and the viewport is still at its narrowest.
             Measured: 52px overflowed a 360px screen, and the sm step was
             flush to the pixel at 640. A clamp has no cliff to land on.
             
             Pulled back from 9.2vw once the mascot arrived: at that size the
             headline ran the full width of the Shell and the mascot had to
             share the bottom-left corner with a descender. 6.4vw is about
             97px at 1512 and still sets this title in two lines. */
          className={`mx-jump mx-auto !leading-[0.88] !text-[clamp(34px,6.4vw,156px)] ${badge ? 'mt-8' : ''}`}
        >
          <JumpWords>{title}</JumpWords>
        </Shout>

        {intro && (
          <p className="mx mx-auto mt-7 max-w-[52ch] text-lg font-medium leading-relaxed text-mx-ink/75 sm:text-xl">
            {intro}
          </p>
        )}

        {actions && (
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">{actions}</div>
        )}
      </Shell>

      {/* Explicit layers, because all three of these are positioned and DOM
          order alone would paint the mascot over the headline:
            z-0  mascot   — behind everything, cropped by the clouds
            z-10 clouds   — hide its feet, so it reads as standing in them
            z-20 the text — always on top
          Hidden below sm: at 390px a mascot in the corner and centred type
          are fighting for the same space, and the type wins. */}
      {mascot && (
        <div
          /* Sits well ABOVE the section floor, not on it.
          
             The SVG is 460x540 but the drawing only starts a fifth of the way
             down it — the cap tops out at y=112 — so a box anchored at
             bottom-0 spends its first 80px on empty canvas and parks the whole
             character inside the clouds. Measured at 1512: the drawing ran
             513..808 with the cloud crest at 655, which left the cap and
             nothing else.
             
             60px rather than the 150 this started at, because the SVG now
             carries 120 units of extra body below the drawing (see Mascot).
             That lengthens the box downward, so a smaller offset puts the
             face at the same height while the body still reaches past the
             deepest cloud valley. */
          className="pointer-events-none absolute bottom-[95px] left-[1%] z-0 hidden w-[clamp(200px,22vw,390px)] sm:block"
        >
          <Mascot />
        </div>
      )}

      {/* Two banks of cloud sliding opposite ways as the section scrolls
          past, so the band below is revealed from behind weather rather than
          from under a line. The front bank's flat bar keeps the join opaque at
          every offset — see CloudDrift. */}
      <CloudDrift fill={fill} tint={tint} className="z-10 h-[90px] sm:h-[150px] lg:h-[190px]" />
    </section>
  );
}

/* ------------------------------------------------------- credential bar --- */

/** The compact "taught by" strip T1 asks for, in place of a photo row. */
export function TaughtBy({
  facts, children,
}: { facts: string[]; children?: React.ReactNode }) {
  return (
    <div className="rounded-[26px] bg-mx-navy px-7 py-9 text-mx-cream sm:px-10 sm:py-11">
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center lg:gap-12">
        <div>
          <p className="mx mb-3 text-[13px] font-semibold uppercase tracking-[0.16em] text-mx-sun">
            Who teaches it
          </p>
          <Shout color="cream" className="!text-[30px] sm:!text-[40px]">
            Taught by Hina, every session
          </Shout>
          <ul className="mx mt-7 flex flex-wrap gap-x-8 gap-y-3">
            {facts.map((f) => (
              <li key={f} className="flex items-center gap-2.5 text-[15px] font-medium text-mx-cream/85">
                <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-mx-sun text-mx-navy">
                  <IconCheck size={12} />
                </span>
                {f}
              </li>
            ))}
          </ul>
        </div>
        {children && <div className="shrink-0">{children}</div>}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------ sky word ---- */

/**
 * One word set enormous, as an outline, sitting in a bank of cloud.
 *
 * The outline is `-webkit-text-stroke` with the width in `em`, not px, so it
 * tracks the font size through the whole clamp — a 3px rule that looks right
 * at 240px is a heavy slab at 56px on a phone. Prefixed, but every current
 * browser supports it; if one ever does not, the fallback is a transparent
 * word, so the `color` is set to the stroke colour first and only then
 * overridden.
 *
 * The padding is asymmetric: the cloud bank hangs about a third of the word's
 * height below it, so the space underneath has to clear that or the clouds
 * land on the first line of whatever follows.
 *
 * A bank of small white clouds sits in FRONT of the word, clipping its feet,
 * so it reads as sinking into them. Static — no drift class — and sized
 * against the word rather than the band, so they hold their place as the type
 * scales. White means the band underneath cannot also be white.
 */
export function SkyWord({
  children, as: Tag = 'h2', stroke = '#263270',
}: {
  children: React.ReactNode;
  as?: 'h1' | 'h2';
  stroke?: string;
}) {
  return (
    <div className="pb-20 pt-8 sm:pb-28 sm:pt-12">
      {/* `w-fit` is what makes the clouds land where they are meant to. The
          wrapper hugs the word, so a percentage offset is a percentage of the
          WORD — put the clouds on the block instead and they slide along it
          as the clamp changes the type size. */}
      <div className="relative mx-auto w-fit">
        <Tag
          className="mx-cloudy relative text-center leading-[0.9] text-[clamp(56px,15vw,280px)] [filter:drop-shadow(0_4px_4px_rgba(27,35,80,0.10))]"
          style={{
            color: stroke,
            WebkitTextStroke: `0.026em ${stroke}`,
            WebkitTextFillColor: 'transparent',
          }}
        >
          {children}
        </Tag>

        {/* Two clusters, one at each end, and nothing under the middle.
        
            Two clouds per cluster, with a gap — not three overlapping. Run
            together with negative margins they merge into one continuous
            mass and read as a row of lumps; set apart, each keeps its own
            rounded silhouette. One small, one big, mirrored left to right.
            
            Sized so the big one clips roughly the bottom quarter of the
            letters. At 46% of the word it reached halfway up and buried the
            K's leg and the 1 entirely.
            
            Each cluster is its own flex row with `items-end`, so the puffs
            share a baseline and the cluster can be placed as one unit — the
            earlier version positioned every cloud separately and they drifted
            apart at different heights whenever the type scaled.
            
            In FRONT of the letters, not behind: behind, a white cloud just
            fills the outline's transparent counters and there is no overlap
            to see. They sit high enough to cut into the feet of K1 and E2 —
            dropped below the baseline they read as a bank parked under the
            word rather than the word standing in cloud.
            
            The shadow is on the CLUSTER, not on each cloud: per-cloud, every
            puff casts onto the one next to it and the overlaps turn into
            grey seams. One filter on the row shadows the union. */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-[-27%] left-[-7%] flex w-[38%] items-end [filter:drop-shadow(0_9px_14px_rgba(27,35,80,0.13))]"
        >
          <Cloud fill="#FFFFFF" className="w-[34%]" />
          <Cloud fill="#FFFFFF" className="ml-[3%] w-[63%]" />
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-[-29%] right-[-8%] flex w-[40%] items-end [filter:drop-shadow(0_9px_14px_rgba(27,35,80,0.13))]"
        >
          <Cloud fill="#FFFFFF" className="w-[62%]" />
          <Cloud fill="#FFFFFF" className="ml-[3%] w-[35%]" />
        </div>
      </div>
    </div>
  );
}
