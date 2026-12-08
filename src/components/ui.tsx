import Image from 'next/image';
import Link from 'next/link';
import { IconArrowRight } from './icons';

/* ------------------------------------------------------------------ layout */

export function Shell({ children, className = '', wide = false }: {
  children: React.ReactNode; className?: string; wide?: boolean;
}) {
  return (
    <div className={`mx-auto w-full ${wide ? 'max-w-wide' : 'max-w-site'} px-5 sm:px-8 ${className}`}>
      {children}
    </div>
  );
}

export function Section({ children, tone = 'white', className = '', id }: {
  children: React.ReactNode;
  tone?: 'white' | 'soft' | 'lilac' | 'mist' | 'cream';
  className?: string;
  id?: string;
}) {
  const tones = {
    white: 'bg-bg', soft: 'bg-soft', lilac: 'bg-lilac', mist: 'bg-mist', cream: 'bg-cream',
  };
  return (
    <section id={id} className={`${tones[tone]} py-16 sm:py-20 lg:py-24 ${className}`}>
      {children}
    </section>
  );
}

/* -------------------------------------------------------------------- type */

/** The reference's defining type move: heavy, tight, friendly. */
export function H2({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <h2 className={`text-balance text-[30px] font-extrabold leading-[1.12] sm:text-4xl lg:text-[42px] ${className}`}>
      {children}
    </h2>
  );
}

/* ----------------------------------------------------------------- actions */

const variants = {
  brand: 'bg-brand text-on-brand hover:bg-brand-hover',
  teal: 'bg-teal text-white hover:brightness-95',
  violet: 'bg-violet text-white hover:brightness-95',
  white: 'bg-white text-ink hover:bg-white/90',
  outline: 'border-2 border-line bg-white text-ink hover:border-ink/35',
} as const;

export function Btn({
  href, children, variant = 'brand', external = false, event, arrow = false,
  size = 'md', className = '',
}: {
  href: string; children: React.ReactNode; variant?: keyof typeof variants;
  external?: boolean; event?: string; arrow?: boolean;
  size?: 'md' | 'lg'; className?: string;
}) {
  const sizing = size === 'lg' ? 'min-h-[56px] px-8 text-base' : 'min-h-[48px] px-6 text-[15px]';
  const cls = `group inline-flex items-center justify-center gap-2 rounded-full font-bold transition ${sizing} ${variants[variant]} ${className}`;
  const inner = (
    <>
      {children}
      {arrow && <IconArrowRight size={17} className="transition-transform duration-300 group-hover:translate-x-1" />}
    </>
  );
  return external ? (
    <a href={href} target="_blank" rel="noopener" data-event={event} className={cls}>{inner}</a>
  ) : (
    <Link href={href} data-event={event} className={cls}>{inner}</Link>
  );
}

export function ArrowLink({ href, children, external = false, event, className = '' }: {
  href: string; children: React.ReactNode; external?: boolean; event?: string; className?: string;
}) {
  const cls = `group inline-flex items-center gap-1.5 font-bold text-teal transition-colors hover:text-brand ${className}`;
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

/* ------------------------------------------------------------- colour tile */

export const tileTones = {
  teal:   { bg: 'bg-teal-soft', fg: 'text-teal' },
  orange: { bg: 'bg-orange-soft', fg: 'text-orange' },
  grass:  { bg: 'bg-grass-soft', fg: 'text-grass' },
  coral:  { bg: 'bg-coral-soft', fg: 'text-coral' },
  violet: { bg: 'bg-violet-soft', fg: 'text-violet' },
  sun:    { bg: 'bg-sun-soft', fg: 'text-sun' },
} as const;

export type ToneKey = keyof typeof tileTones;

/** Solid round icon badge, as used beside each feature heading. */
export function IconBadge({ tone, children, size = 'md' }: {
  tone: ToneKey; children: React.ReactNode; size?: 'md' | 'lg';
}) {
  const solid: Record<ToneKey, string> = {
    teal: 'bg-teal', orange: 'bg-orange', grass: 'bg-grass',
    coral: 'bg-coral', violet: 'bg-violet', sun: 'bg-sun',
  };
  const dim = size === 'lg' ? 'h-14 w-14' : 'h-12 w-12';
  return (
    <span className={`grid ${dim} shrink-0 place-items-center rounded-2xl text-white ${solid[tone]}`}>
      {children}
    </span>
  );
}

/* ------------------------------------------------------------------ photos */

/** A photo in a rounded, optionally tilted frame — the collage building block. */
export function PhotoFrame({
  src, alt, tilt = 0, className = '', sizes = '(max-width: 768px) 45vw, 22vw', priority = false,
}: {
  src: string; alt: string; tilt?: number; className?: string; sizes?: string; priority?: boolean;
}) {
  // No position utility on the wrapper: the caller supplies it (the collage
  // positions these absolutely, and Tailwind would otherwise win with `relative`).
  // The inner element is what `fill` measures against.
  return (
    <div
      className={`overflow-hidden rounded-[22px] bg-soft shadow-[0_6px_20px_rgba(25,32,63,.10)] ${className}`}
      style={tilt ? { transform: `rotate(${tilt}deg)` } : undefined}
    >
      <span className="relative block h-full w-full">
        <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className="object-cover" />
      </span>
    </div>
  );
}

/* ------------------------------------------------------------------- logos */

export function Logo({ className = '', priority = false }: { className?: string; priority?: boolean }) {
  return (
    <Image
      src="/logo-wordmark.png"
      alt="Learning Inn"
      width={1169}
      height={254}
      priority={priority}
      className={`w-auto ${className}`}
    />
  );
}
