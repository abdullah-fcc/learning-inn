/**
 * Flat geometric illustration kit for the Maxima variant.
 * Everything is inline SVG so it scales, recolours and weighs almost nothing.
 */

const C = {
  brick: '#F4511E', coral: '#FF7A59', sun: '#FFCF54', navy: '#263270',
  teal: '#16AFBA', lav: '#8E7BE8', grass: '#55AF48', cream: '#FFF8E8',
} as const;

export type ArtColor = keyof typeof C;

/* --------------------------------------------------------------- clouds */

/**
 * The viewBox starts at -8, not 0. The tallest bump is a circle at cy 36 with
 * r 42, so its crown reaches y = -6 — six units above where the box used to
 * begin, which sliced the top of every cloud flat. The extra headroom (and two
 * units of slack past the crown) lets the curve close.
 */
export function Cloud({ className = '', fill = C.cream }: { className?: string; fill?: string }) {
  return (
    <svg viewBox="0 -8 200 98" className={className} aria-hidden="true" fill={fill}>
      <rect x="18" y="44" width="164" height="44" rx="22" />
      <circle cx="68" cy="46" r="34" />
      <circle cx="122" cy="36" r="42" />
      <circle cx="36" cy="58" r="24" />
    </svg>
  );
}

/** Scattered clouds across a band. Purely decorative. */
export function CloudField({ className = '' }: { className?: string }) {
  const spots = [
    { c: 'left-[2%]  top-[8%]  w-[120px]', d: '0s' },
    { c: 'left-[22%] top-[52%] w-[90px]',  d: '-3s' },
    { c: 'left-[46%] top-[14%] w-[150px]', d: '-6s' },
    { c: 'right-[20%] top-[62%] w-[105px]', d: '-2s' },
    { c: 'right-[3%] top-[20%] w-[135px]', d: '-8s' },
  ];
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      {spots.map((s) => (
        <Cloud key={s.c} className={`mx-drift absolute ${s.c}`} />
      ))}
    </div>
  );
}

/* -------------------------------------------------------------- props */

/** A pencil, drawn lying flat so a rotation class can set its angle. */
export function Pencil({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 220 64" className={className} aria-hidden="true">
      <path d="M62 10h126a6 6 0 0 1 6 6v32a6 6 0 0 1-6 6H62z" fill={C.sun} />
      <path d="M62 10h26v44H62z" fill={C.brick} />
      <path d="M118 10h22v44h-22z" fill={C.coral} />
      <path d="M62 10 14 32l48 22z" fill="#F0DCC0" />
      <path d="M30 24 14 32l16 8z" fill={C.navy} />
      <path d="M194 14h12a10 10 0 0 1 0 36h-12z" fill={C.teal} />
    </svg>
  );
}

/** An open book: two pages meeting at a spine. */
export function Book({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 150" className={className} aria-hidden="true">
      <path d="M100 36 14 14v102l86 22z" fill={C.teal} />
      <path d="M100 36 186 14v102l-86 22z" fill={C.lav} />
      <path d="M100 36v102" stroke={C.cream} strokeWidth="7" strokeLinecap="round" />
    </svg>
  );
}

/* ----------------------------------------------------------- characters */

/** A stacked-arch tower — the reference's signature building block. */
export function ArchStack({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 260 300" className={className} aria-hidden="true">
      <path d="M20 300V120a60 60 0 0 1 120 0v180z" fill={C.teal} />
      <rect x="20" y="210" width="120" height="40" fill={C.sun} />
      <path d="M140 300V170a50 50 0 0 1 100 0v130z" fill={C.coral} />
      <circle cx="190" cy="205" r="20" fill={C.cream} />
      <circle cx="190" cy="205" r="8" fill={C.navy} />
      <rect x="60" y="255" width="40" height="45" rx="20" fill={C.navy} />
    </svg>
  );
}

/** The friendly blob, built from Rayyan's own mascot sketch. */
export function Blob({ className = '', body = C.navy }: { className?: string; body?: string }) {
  return (
    <svg viewBox="0 0 320 340" className={className} aria-hidden="true">
      {/* arms */}
      <path d="M62 230C20 196 14 156 24 124" fill="none" stroke={body} strokeWidth="30" strokeLinecap="round" />
      <path d="M258 240c38-16 54-34 68-58" fill="none" stroke={body} strokeWidth="30" strokeLinecap="round" />
      {/* body */}
      <path d="M40 340C40 180 86 20 160 20s120 160 120 320z" fill={body} />
      {/* cap */}
      <g transform="rotate(-8 160 24)">
        <polygon points="96,24 160,0 224,24 160,48" fill={C.teal} />
        <rect x="132" y="24" width="56" height="20" rx="4" fill="#0E8A93" />
      </g>
      {/* face */}
      <circle cx="120" cy="150" r="26" fill={C.cream} />
      <circle cx="200" cy="150" r="26" fill={C.cream} />
      <circle cx="128" cy="146" r="11" fill="#10163F" />
      <circle cx="208" cy="146" r="11" fill="#10163F" />
      <ellipse cx="86" cy="200" rx="17" ry="10" fill={C.coral} />
      <ellipse cx="234" cy="200" rx="17" ry="10" fill={C.coral} />
      <path d="M130 192q30 56 60 0z" fill="#10163F" />
    </svg>
  );
}

/** A caterpillar of coloured circles with a face — pure decoration. */
export function Caterpillar({ className = '', head = C.grass }: { className?: string; head?: string }) {
  // `head` is overridable: the default green disappears on the green band.
  const segs = [
    { cx: 44, r: 40, fill: head }, { cx: 112, r: 34, fill: C.sun },
    { cx: 170, r: 28, fill: C.coral }, { cx: 218, r: 22, fill: C.lav },
  ];
  return (
    <svg viewBox="0 0 260 90" className={className} aria-hidden="true">
      {segs.slice().reverse().map((s) => (
        <circle key={s.cx} cx={s.cx} cy="48" r={s.r} fill={s.fill} />
      ))}
      <circle cx="32" cy="40" r="7" fill={C.cream} />
      <circle cx="56" cy="40" r="7" fill={C.cream} />
      <circle cx="33" cy="41" r="3.5" fill={C.navy} />
      <circle cx="57" cy="41" r="3.5" fill={C.navy} />
      <path d="M30 14l6-12M58 14l-6-12" stroke={C.navy} strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}

export function Kite({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 220" className={className} aria-hidden="true">
      <polygon points="60,10 100,70 60,140" fill={C.teal} />
      <polygon points="60,10 20,70 60,140" fill={C.brick} />
      <line x1="20" y1="70" x2="100" y2="70" stroke={C.cream} strokeWidth="4" />
      <path d="M60 140q22 26 0 50q-22 26 4 28" fill="none" stroke={C.navy} strokeWidth="3" strokeLinecap="round" />
      <polygon points="48,168 70,178 48,188" fill={C.sun} />
    </svg>
  );
}

export function SunBurst({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 160 160" className={className} aria-hidden="true">
      <circle cx="80" cy="80" r="42" fill={C.sun} />
      {Array.from({ length: 12 }).map((_, i) => (
        <rect
          key={i}
          x="76" y="4" width="8" height="22" rx="4" fill={C.sun}
          transform={`rotate(${i * 30} 80 80)`}
        />
      ))}
    </svg>
  );
}

/** Confetti shapes used to break up flat bands. */
export function Confetti({ className = '' }: { className?: string }) {
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      <span className="absolute left-[6%] top-[22%] h-9 w-9 rotate-12 rounded-lg bg-mx-sun/70" />
      <span className="absolute right-[9%] top-[16%] h-7 w-7 -rotate-12 rounded-full bg-mx-coral/70" />
      <span className="absolute bottom-[18%] left-[16%] h-8 w-8 rounded-full bg-mx-teal/60" />
      <span className="absolute bottom-[24%] right-[18%] h-10 w-10 rotate-[20deg] rounded-xl bg-mx-lav/60" />
    </div>
  );
}

export const artColors = C;

/* ----------------------------------------------------------- cloud edge */

/**
 * A scalloped band of cloud along the edge of a section, bleeding off both
 * sides — the transition in the Aitchison page mock.
 *
 * `Cloud` above is a single floating shape and cannot do this: a row of them
 * leaves gaps where they meet, and the gaps move as the viewport changes. This
 * is one path with a flat baseline and eleven circular bumps whose diameters
 * add up to exactly the 1200-unit viewBox, so it ends where it begins and can
 * be stretched to any width without a seam.
 *
 * `preserveAspectRatio="none"` is deliberate. It makes the bumps wider on a
 * wide screen rather than taller, which is what keeps the band the same height
 * at 390px and at 2560px — and a cloud that is a little wide still reads as a
 * cloud, where one that grew to 300px tall would eat the section.
 *
 * The fill must match the band on the far side of the edge, or the scallop
 * reads as a shape sitting on a line instead of as the edge itself.
 */
export function CloudEdge({
  fill = '#FFFFFF', flip = false, className = '',
}: { fill?: string; flip?: boolean; className?: string }) {
  /* Overlapping circles on a bar, not a path of arcs.
     
     Two earlier attempts both failed on the same geometry. Half-circle arcs
     laid side by side meet at a cusp, so the silhouette came out as pointed
     peaks with shallow valleys. Switching to major arcs only moved the cusp:
     each bubble curled back under at its ends and the next one started up
     from there, giving spikes at the top instead.
     
     A row of circles has no joins to get wrong. They overlap their
     neighbours — every gap here is smaller than either radius — so the union
     is one smooth, bulgy outline, which is what reads as cloud. The bar
     underneath spans the full width and makes the shape solid to the bottom
     edge, and `Cloud` above is built the same way for the same reason.
     
     The first and last circle share a radius and sit on x = 0 and x = 1200,
     so the shape tiles against itself without a seam. */
  /* cx, cy, r. The centre line varies as well as the radius — with every
     puff on one cy the only thing that changed between them was the radius,
     a 50-unit spread in a 180-unit box, and the edge came out as a gentle
     ripple. Moving cy as well puts the tops between 8 and 82, so the
     silhouette swings through half the band.

     Checked: every neighbour overlaps (radii sum > gap), every puff clears
     the bar at y=120, none escapes the top of the box, and the first and
     last share cy/r so the shape tiles against itself. */
  const puffs: [number, number, number][] = [
    [0, 150, 78], [95, 128, 112], [200, 152, 72], [295, 134, 100],
    [405, 148, 85], [500, 126, 118], [615, 150, 76], [705, 132, 105],
    [815, 152, 70], [900, 128, 115], [1015, 150, 80], [1110, 136, 98],
    [1200, 150, 78],
  ];

  return (
    <svg
      viewBox="0 0 1200 180"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={`block w-full ${flip ? 'rotate-180' : ''} ${className}`}
    >
      <g fill={fill}>
        <rect x="0" y="120" width="1200" height="60" />
        {puffs.map(([cx, cy, r]) => (
          <circle key={cx} cx={cx} cy={cy} r={r} />
        ))}
      </g>
    </svg>
  );
}

