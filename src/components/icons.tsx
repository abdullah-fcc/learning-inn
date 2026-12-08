/** Line icons, 1.5px stroke, no circles (docs/09 §5). */
type P = { size?: number; className?: string };

const base = (size: number, className?: string) => ({
  width: size,
  height: size,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.5,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  'aria-hidden': true,
  focusable: 'false' as const,
  className,
});

export const IconArrowRight = ({ size = 20, className }: P) => (
  <svg {...base(size, className)}>
    <path d="M4.5 12h15M13 5.5l6.5 6.5-6.5 6.5" />
  </svg>
);

export const IconChevronLeft = ({ size = 20, className }: P) => (
  <svg {...base(size, className)}><path d="M15 5l-7 7 7 7" /></svg>
);

export const IconChevronRight = ({ size = 20, className }: P) => (
  <svg {...base(size, className)}><path d="M9 5l7 7-7 7" /></svg>
);

export const IconClose = ({ size = 24, className }: P) => (
  <svg {...base(size, className)}><path d="M6 6l12 12M18 6L6 18" /></svg>
);

export const IconPhone = ({ size = 20, className }: P) => (
  <svg {...base(size, className)}>
    <path d="M6.5 3.5h3l1.5 4-2 1.3a12 12 0 0 0 5.2 5.2l1.3-2 4 1.5v3a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 4.5 5.7 2 2 0 0 1 6.5 3.5z" />
  </svg>
);

/* The WhatsApp mark is a SOLID glyph: a ring for the bubble with the handset
   cut into it. It was inheriting base()'s `fill: none; stroke: currentColor`,
   which drew the bubble as a thin outline and the handset as a solid blob —
   two different weights in one icon, and nothing like the real mark. Fill and
   stroke are overridden here, and the path is the standard 24x24 outline. */
export const IconWhatsApp = ({ size = 22, className }: P) => (
  <svg {...base(size, className)} fill="currentColor" stroke="none" strokeWidth={0}>
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0 0 20.465 3.4" />
  </svg>
);
/** Animates between three bars and a cross. */
export const IconMenuBars = ({ open, className }: { open: boolean; className?: string }) => (
  <svg
    width="26" height="16" viewBox="0 0 26 16"
    fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round"
    aria-hidden="true" focusable="false" className={className}
  >
    <path
      d="M1 1h24"
      className="origin-center transition-transform duration-300 ease-out"
      style={open ? { transform: 'translateY(7px) rotate(45deg)' } : undefined}
    />
    <path
      d="M1 8h24"
      className="transition-opacity duration-200 ease-out"
      style={open ? { opacity: 0 } : undefined}
    />
    <path
      d="M1 15h24"
      className="origin-center transition-transform duration-300 ease-out"
      style={open ? { transform: 'translateY(-7px) rotate(-45deg)' } : undefined}
    />
  </svg>
);

export const IconStar = ({ size = 16, className }: P) => (
  <svg {...base(size, className)} stroke="none" fill="currentColor">
    <path d="M12 3.5l2.6 5.3 5.9.86-4.25 4.14 1 5.86L12 16.9l-5.25 2.76 1-5.86L3.5 9.66l5.9-.86L12 3.5z" />
  </svg>
);

export const IconPin = ({ size = 20, className }: P) => (
  <svg {...base(size, className)}>
    <path d="M12 21s7-5.1 7-10.5A7 7 0 0 0 5 10.5C5 15.9 12 21 12 21z" />
    <circle cx="12" cy="10.5" r="2.5" />
  </svg>
);

export const IconClock = ({ size = 20, className }: P) => (
  <svg {...base(size, className)}><circle cx="12" cy="12" r="8.5" /><path d="M12 7.5V12l3 1.8" /></svg>
);

export const IconUsers = ({ size = 20, className }: P) => (
  <svg {...base(size, className)}>
    <circle cx="9" cy="8" r="3.2" /><path d="M3.5 19.5a5.5 5.5 0 0 1 11 0" />
    <path d="M16 5.2a3.2 3.2 0 0 1 0 5.6M17 14.6a5.5 5.5 0 0 1 3.5 4.9" />
  </svg>
);

export const IconBook = ({ size = 20, className }: P) => (
  <svg {...base(size, className)}>
    <path d="M4 5.5A1.5 1.5 0 0 1 5.5 4H11v15H5.5A1.5 1.5 0 0 1 4 17.5z" />
    <path d="M20 5.5A1.5 1.5 0 0 0 18.5 4H13v15h5.5a1.5 1.5 0 0 0 1.5-1.5z" />
  </svg>
);

export const IconTarget = ({ size = 20, className }: P) => (
  <svg {...base(size, className)}>
    <circle cx="12" cy="12" r="8.5" /><circle cx="12" cy="12" r="4.5" />
    <circle cx="12" cy="12" r="1" fill="currentColor" stroke="none" />
  </svg>
);

export const IconCheck = ({ size = 16, className }: P) => (
  <svg {...base(size, className)}><path d="M4.5 12.5l5 5 10-11" /></svg>
);

export const IconPlus = ({ size = 18, className }: P) => (
  <svg {...base(size, className)}><path d="M12 5v14M5 12h14" /></svg>
);

export const IconMinus = ({ size = 18, className }: P) => (
  <svg {...base(size, className)}><path d="M5 12h14" /></svg>
);

export const IconChevronDown = ({ size = 18, className }: P) => (
  <svg {...base(size, className)}><path d="M5 8.5l7 7 7-7" /></svg>
);

export const IconInstagram = ({ size = 18, className }: P) => (
  <svg {...base(size, className)}>
    <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
    <circle cx="12" cy="12" r="3.8" />
    <circle cx="17" cy="7" r="1" fill="currentColor" stroke="none" />
  </svg>
);

export const IconMail = ({ size = 20, className }: P) => (
  <svg {...base(size, className)}><rect x="3" y="5.5" width="18" height="13" rx="2" /><path d="M3.5 7l8.5 6 8.5-6" /></svg>
);

export const IconQuote = ({ size = 32, className }: P) => (
  <svg width={size} height={size} viewBox="0 0 32 32" fill="currentColor" aria-hidden="true" className={className}>
    <path d="M12.3 7.5c-4.3 1.9-7.1 5.6-7.1 10.4 0 3.9 2.2 6.6 5.4 6.6 2.7 0 4.7-2 4.7-4.6 0-2.5-1.7-4.3-4-4.3-.5 0-1 .1-1.2.2.5-2.3 2.5-4.4 5-5.5l-2.8-2.8zm13.4 0c-4.3 1.9-7.1 5.6-7.1 10.4 0 3.9 2.2 6.6 5.4 6.6 2.7 0 4.7-2 4.7-4.6 0-2.5-1.7-4.3-4-4.3-.5 0-1 .1-1.2.2.5-2.3 2.5-4.4 5-5.5l-2.8-2.8z" />
  </svg>
);

export const IconPencil = ({ size = 20, className }: P) => (
  <svg {...base(size, className)}>
    <path d="M4 20l.9-3.6L15.3 6a2 2 0 0 1 2.8 2.8L7.6 19.1 4 20z" />
    <path d="M13.5 7.8l2.7 2.7" />
  </svg>
);

export const IconCap = ({ size = 20, className }: P) => (
  <svg {...base(size, className)}>
    <path d="M2.5 9.5L12 5l9.5 4.5L12 14 2.5 9.5z" />
    <path d="M6.5 11.5v4.3c0 1.5 2.5 2.7 5.5 2.7s5.5-1.2 5.5-2.7v-4.3" />
    <path d="M20.5 10v4" />
  </svg>
);

export const IconHeart = ({ size = 20, className }: P) => (
  <svg {...base(size, className)}>
    <path d="M12 20s-7-4.4-7-9.2A4 4 0 0 1 12 8a4 4 0 0 1 7 2.8c0 4.8-7 9.2-7 9.2z" />
  </svg>
);

export const IconCalendar = ({ size = 20, className }: P) => (
  <svg {...base(size, className)}>
    <rect x="3.5" y="5" width="17" height="15.5" rx="3" />
    <path d="M3.5 10h17M8 3.5v3M16 3.5v3" />
  </svg>
);

export const IconShield = ({ size = 20, className }: P) => (
  <svg {...base(size, className)}>
    <path d="M12 3l7 2.6v5.2c0 4.3-2.9 8.2-7 9.2-4.1-1-7-4.9-7-9.2V5.6L12 3z" />
    <path d="M9 12l2.2 2.2L15.5 10" />
  </svg>
);

export const IconSparkle = ({ size = 20, className }: P) => (
  <svg {...base(size, className)}>
    <path d="M12 3.5l1.9 4.9 4.9 1.9-4.9 1.9L12 17.1l-1.9-4.9-4.9-1.9 4.9-1.9L12 3.5z" />
    <path d="M18.5 16.5l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8.8-2z" />
  </svg>
);

export const IconSun = ({ size = 20, className }: P) => (
  <svg {...base(size, className)}>
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2.5v2M12 19.5v2M4.2 4.2l1.4 1.4M18.4 18.4l1.4 1.4M2.5 12h2M19.5 12h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4" />
  </svg>
);
