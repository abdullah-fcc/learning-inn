import Link from 'next/link';
import Image from 'next/image';
import { Shell, Btn } from './ui';
import { IconInstagram, IconWhatsApp, IconPhone } from '../icons';
import { programmes, site, telLink, waLink, waMessages } from '@/lib/site';

/* The programme column is built from programmes.json rather than typed out,
   so it cannot fall behind the data the rest of the site renders — the
   hand-written version had already lost English and IELTS. */
const COLUMNS = [
  {
    title: 'Programmes',
    links: programmes.map((p) => ({ href: p.href, label: p.title })),
  },
  {
    title: 'Learning Inn',
    links: [
      { href: '/about', label: 'About · Meet Hina' },
      { href: '/aitchison-preparation/admission-guide', label: 'Admission guide' },
      { href: '/reviews', label: 'Results and reviews' },
      { href: '/admissions', label: 'Admissions' },
      { href: '/contact', label: 'Contact' },
    ],
  },
];

function Social({ href, label, children }: { href: string; label: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener"
      aria-label={label}
      className="grid h-11 w-11 place-items-center rounded-full bg-mx-butter text-mx-navy transition hover:bg-mx-navy hover:text-white"
    >
      {children}
    </a>
  );
}

export function Footer() {
  const year = new Date().getFullYear();

  return (
    /* pb-28 used to be clearance for the mobile call bar. The bar is not on
       this page any more, so the floor is the same 24px it is everywhere
       else, plus whatever the handset's home indicator needs. */
    <footer className="bg-mx-sun pb-[calc(24px+env(safe-area-inset-bottom))] pt-0 sm:pb-6">
      <Shell>
        {/* The white card tucks up into the band above, as in the reference. */}
        {/* `relative z-10` is load-bearing: the card is pulled up over the CTA
            band, whose inner element is positioned. Without a stacking context
            of its own the card's top strip paints underneath it. */}
        {/* The reference's footer is one tall panel: links at the top left,
            socials and the CTA at the top right, then a deliberate stretch of
            empty space, then the wordmark running most of the width with the
            small print set against it. The height is the point — it reads as a
            room rather than a strip. */}
        <div className="relative z-10 -mt-14 flex min-h-[640px] flex-col rounded-[40px] bg-mx-cream p-8 sm:p-12 lg:min-h-[760px] lg:p-16">
          {/* ---- links, with the social row and CTA on the same line ---- */}
          {/* Three link columns plus "Visit us" is four blocks, and they used
              to sit in a 3-wide grid that also had to share the row with the
              social-and-CTA group from lg up. At 1440 that left each column
              about 150px: "Homework Help and Classes" broke onto two lines and
              the street address onto three. Four columns, and the CTA group
              only moves alongside at xl, where there is room for both. */}
          <div className="flex flex-col gap-12 min-[1400px]:flex-row min-[1400px]:justify-between min-[1400px]:gap-16">
            <div className="grid flex-1 gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-12">
              {COLUMNS.map((col) => (
                <div key={col.title}>
                  <h2 className="mx text-[12px] font-semibold uppercase tracking-wider text-mx-ink/40">
                    {col.title}
                  </h2>
                  <ul className="mt-5 space-y-2.5">
                    {col.links.map((l) => (
                      <li key={l.href}>
                        <Link href={l.href} className="mx text-[18px] font-medium leading-snug text-mx-navy transition hover:text-mx-brick lg:text-[21px]">
                          {l.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}

              <div>
                <h2 className="mx text-[12px] font-semibold uppercase tracking-wider text-mx-ink/40">
                  Visit us
                </h2>
                <ul className="mx mt-5 space-y-2.5 text-[18px] font-medium leading-snug text-mx-navy lg:text-[21px]">
                  <li>
                    <a
                      href={site.address.directionsUrl}
                      target="_blank" rel="noopener" data-event="directions_click"
                      className="transition hover:text-mx-brick"
                    >
                      {site.address.street}<br />{site.address.locality} {site.address.postalCode}
                    </a>
                  </li>
                  <li>
                    <a href={telLink} data-event="call_click" className="inline-flex items-center gap-2 transition hover:text-mx-brick">
                      <IconPhone size={18} /> {site.phone.display}
                    </a>
                  </li>
                  <li className="text-[16px] text-mx-ink/55">
                    {site.hours.display}
                    <span className="block text-mx-ink/40">{site.hours.closedDisplay}</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* This row is what made the whole page scroll sideways on a
                phone. `shrink-0` plus `whitespace-nowrap` on a button whose
                label is 27 characters long came to 300px of pill beside 100px
                of socials — 76px past a 390px screen, and the body grew to
                match. Below sm the two stack and the pill takes the width it
                is given; `shrink-0` only applies from lg, where the row sits
                beside the link columns and has to keep its size. */}
            <div className="flex flex-col items-stretch gap-5 sm:flex-row sm:items-center sm:gap-4 min-[1400px]:shrink-0 min-[1400px]:gap-5">
              <div className="flex gap-2.5">
                <Social href={site.social.instagram} label="Learning Inn on Instagram">
                  <IconInstagram size={21} />
                </Social>
                <Social href={waLink(waMessages.general)} label={`WhatsApp ${site.whatsapp.display}`}>
                  <IconWhatsApp size={21} />
                </Social>
              </div>

              <Btn
                href={waLink(waMessages.assessment)}
                external
                event="whatsapp_click"
                size="lg"
                arrow
                className="!px-6 text-center sm:whitespace-nowrap sm:!px-9"
              >
                Book a diagnostic assessment
              </Btn>
            </div>
          </div>

          {/* `mt-auto` is what holds the panel open: the wordmark is pushed to
              the floor, so the empty middle grows with the panel instead of
              the block drifting up under the links. */}
          <div className="mt-auto flex flex-col gap-10 pt-20 lg:flex-row lg:items-end lg:justify-between lg:gap-16 lg:pt-28">
            <Image
              src="/logo-wordmark.png"
              alt="Learning Inn"
              width={1169}
              height={254}
              priority={false}
              className="h-auto w-full max-w-[560px] lg:max-w-[52%]"
            />

            <div className="mx shrink-0 space-y-2 text-[14px] font-medium leading-relaxed text-mx-ink/55 lg:max-w-[36ch] lg:text-right">
              <p className="text-[15px] font-semibold text-mx-navy">Faith · Hard work · Success</p>
              <p>{site.disclaimer}</p>
              <p>
                © {year} Learning Inn ·{' '}
                <Link href="/privacy" className="underline underline-offset-2 transition hover:text-mx-brick">
                  Privacy and photo policy
                </Link>
              </p>
            </div>
          </div>
        </div>
      </Shell>
    </footer>
  );
}
