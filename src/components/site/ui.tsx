import Link from 'next/link';
import Image from 'next/image';
import { IconArrowRight } from '../icons';

/** The deck's card faces.
 *
 *  These were private to Hero.tsx while it was the only thing that drew a
 *  card. Now the "how a curious kid grows" strands use the same face, so the
 *  palette lives here — one definition, and a card looks like a card wherever
 *  it turns up. The hero cycles all six; other sections take as many as they
 *  need from the front. */
export const CARD_SKINS = [
  { face: 'bg-mx-brick', title: 'text-mx-sun', body: 'text-white/90' },
  { face: 'bg-mx-lav', title: 'text-white', body: 'text-white/90' },
  { face: 'bg-mx-teal', title: 'text-mx-sun', body: 'text-white/90' },
  { face: 'bg-mx-grass', title: 'text-mx-sun', body: 'text-white/90' },
  { face: 'bg-mx-navy', title: 'text-mx-sun', body: 'text-white/85' },
  { face: 'bg-mx-sun', title: 'text-mx-brick', body: 'text-mx-ink/80' },
];

/** The container every section sits in.
 *
 *  Near full-bleed, not a narrow measure: the reference runs its content to
 *  roughly 48px of the window edge at desktop width — measured off the live
 *  site, a panel spanning 50px to 1462px in a 1512px window — rather than
 *  capping it and leaving a band of empty page down either side. The cap here
 *  only catches very wide monitors, where a line of text would otherwise run
 *  too long to read. */
export function Shell({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-[1760px] px-5 sm:px-8 lg:px-12 ${className}`}>{children}</div>;
}

export function Band({
  children, tone = 'butter', className = '', id,
}: {
  children: React.ReactNode;
  tone?: 'butter' | 'cream' | 'grass' | 'navy' | 'teal' | 'white';
  className?: string;
  id?: string;
}) {
  const tones = {
    butter: 'bg-mx-butter text-mx-ink',
    cream: 'bg-mx-cream text-mx-ink',
    white: 'bg-white text-mx-ink',
    grass: 'bg-mx-grass text-white',
    navy: 'bg-mx-navy text-white',
    teal: 'bg-mx-teal text-white',
  };
  return (
    <section id={id} className={`relative overflow-hidden py-16 sm:py-20 lg:py-28 ${tones[tone]} ${className}`}>
      {children}
    </section>
  );
}

/** Oversized all-caps display, the reference's loudest move.
 *
 *  `as` exists because this was hard-coded to <h2> while it was only ever the
 *  home page's section headings. Once it became every page's title too, that
 *  left the whole site with no <h1> at all — on a site whose entire job is to
 *  be found by a parent searching "Aitchison preparation Lahore". The default
 *  stays h2, so nothing that was a section heading silently becomes a title;
 *  a page's one real title passes as="h1". */
export function Shout({
  children, color = 'brick', className = '', as: Tag = 'h2',
}: {
  children: React.ReactNode;
  color?: 'brick' | 'navy' | 'cream' | 'white' | 'grass';
  className?: string;
  as?: 'h1' | 'h2' | 'p';
}) {
  const colors = {
    brick: 'text-mx-brick', navy: 'text-mx-navy',
    cream: 'text-mx-cream', white: 'text-white', grass: 'text-mx-grass',
  };
  return (
    <Tag className={`mx-display text-balance text-[38px] sm:text-[56px] lg:text-[74px] ${colors[color]} ${className}`}>
      {children}
    </Tag>
  );
}

const variants = {
  brick: 'bg-mx-brick text-white hover:brightness-110',
  navy: 'bg-mx-navy text-mx-cream hover:bg-mx-brick',
  cream: 'bg-mx-cream text-mx-navy hover:bg-white',
  white: 'bg-white text-mx-navy hover:bg-mx-cream',
  outline: 'border-[3px] border-mx-navy text-mx-navy hover:bg-mx-navy hover:text-mx-cream',
} as const;

/** The one recipe every pill on the variant is built from — shape, height,
 *  type size and hover all live here. Exported so the few cases that cannot
 *  be a <Btn> (a link that drives the page-transition curtain, say) still get
 *  the identical button rather than a hand-rolled near-miss. */
export function btnClass(
  variant: keyof typeof variants = 'brick',
  size: 'md' | 'lg' = 'md',
  className = '',
) {
  const sizing = size === 'lg' ? 'min-h-[58px] px-9 text-[17px]' : 'min-h-[50px] px-7 text-[15px]';
  /* `mx-styled` is a marker, not a style: it means "this element already
     sets its own colour". Containers that restyle every link inside them
     (<Prose>, <PlainCard>) skip anything carrying it. Without that, a Btn
     rendered as an <a> inside a card had its label repainted brick — which on
     a brick button is invisible text on a plain orange pill. */
  return `mx-styled mx group inline-flex items-center justify-center gap-2 rounded-full font-semibold transition ${sizing} ${variants[variant]} ${className}`;
}

/** A text link that nudges its arrow on hover.
 *
 *  Moved here from components/ui.tsx, which belongs to the first design: it
 *  was the last thing the live tree still imported from that file, and its
 *  colours (`text-teal`, `hover:text-brand`) were that design's, not this one's.
 *  Now nothing under components/site reaches outside its own system. */
export function ArrowLink({ href, children, external = false, event, className = '' }: {
  href: string; children: React.ReactNode; external?: boolean; event?: string; className?: string;
}) {
  const cls = `mx-styled mx group inline-flex items-center gap-1.5 font-semibold text-mx-brick transition-colors hover:text-mx-navy ${className}`;
  const inner = (
    <>
      {children}
      <IconArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
    </>
  );
  return external ? (
    <a href={href} target="_blank" rel="noopener" data-event={event} className={cls}>{inner}</a>
  ) : (
    <Link href={href} data-event={event} className={cls}>{inner}</Link>
  );
}

/** The arrow, so a button rendered by hand nudges on hover like the rest. */
export function BtnArrow() {
  return <IconArrowRight size={17} className="transition-transform duration-300 group-hover:translate-x-1" />;
}

export function Btn({
  href, children, variant = 'brick', external = false, event, arrow = false,
  size = 'md', className = '', onClick, ariaExpanded,
}: {
  href?: string; children: React.ReactNode; variant?: keyof typeof variants;
  external?: boolean; event?: string; arrow?: boolean; size?: 'md' | 'lg'; className?: string;
  onClick?: () => void; ariaExpanded?: boolean;
}) {
  const cls = btnClass(variant, size, className);
  const inner = (
    <>
      {children}
      {arrow && <BtnArrow />}
    </>
  );
  // No href means it acts on this page rather than navigating — a real
  // <button>, so it is reachable and announced correctly.
  if (!href) {
    return (
      <button type="button" onClick={onClick} aria-expanded={ariaExpanded} className={cls}>
        {inner}
      </button>
    );
  }
  return external
    ? <a href={href} target="_blank" rel="noopener" data-event={event} className={cls}>{inner}</a>
    : <Link href={href} data-event={event} className={cls}>{inner}</Link>;
}

/** Thick-bordered card, as used all over the reference. */
export function Card({
  children, className = '', tone = 'cream',
}: {
  children: React.ReactNode; className?: string;
  tone?: 'cream' | 'white' | 'brick' | 'navy' | 'teal' | 'sun' | 'butter';
}) {
  const tones = {
    cream: 'bg-mx-cream text-mx-ink', white: 'bg-white text-mx-ink',
    brick: 'bg-mx-brick text-white', navy: 'bg-mx-navy text-mx-cream',
    teal: 'bg-mx-teal text-white', sun: 'bg-mx-sun text-mx-navy',
    butter: 'bg-mx-butter text-mx-ink',
  };
  return <div className={`rounded-[26px] ${tones[tone]} ${className}`}>{children}</div>;
}

export function Photo({
  src, alt, className = '', sizes = '(max-width: 1024px) 100vw, 45vw', priority = false,
}: {
  src: string; alt: string; className?: string; sizes?: string; priority?: boolean;
}) {
  return (
    <div className={`overflow-hidden ${className}`}>
      <span className="relative block h-full w-full">
        <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className="object-cover" />
      </span>
    </div>
  );
}
