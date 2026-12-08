import Link from 'next/link';
import { Shell, Shout, Btn, btnClass, BtnArrow } from '@/components/site/ui';
import { Cloud, Confetti } from '@/components/site/art';
import { waLink, waMessages } from '@/lib/site';

/* Takes the site's own chrome from the root layout, so the header and footer
   are here too — a 404 that loses the navigation is how a visitor leaves. */
const LINKS = [
  { href: '/aitchison-preparation', label: 'Aitchison preparation' },
  { href: '/programmes', label: 'All programmes' },
  { href: '/admissions', label: 'Admissions' },
  { href: '/contact', label: 'Contact and visit' },
];

export default function NotFound() {
  return (
    <main className="relative overflow-hidden bg-mx-butter pb-24 pt-32 sm:pb-32 sm:pt-44">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <Cloud fill="#FFFFFF" className="mx-cloud-r absolute right-[-4%] top-[12%] w-[220px] sm:w-[320px]" />
        <Cloud fill="#FFFFFF" className="mx-cloud-l absolute left-[-6%] top-[58%] hidden w-[240px] sm:block" />
      </div>
      <Confetti />

      <Shell className="relative text-center">
        <p className="mx text-[13px] font-semibold uppercase tracking-[0.2em] text-mx-brick sm:text-[15px]">
          404
        </p>
        <Shout as="h1" color="navy" className="mx-auto mt-5 max-w-[16ch]">
          That page is not here
        </Shout>
        <p className="mx mx-auto mt-6 max-w-[44ch] text-lg font-medium leading-relaxed text-mx-ink/75 sm:text-xl">
          The link may be old, or the address may have a typo. Here is where most
          parents go next.
        </p>

        <ul className="mt-10 flex flex-wrap justify-center gap-3">
          {LINKS.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className={btnClass('white')}>
                {l.label}
                <BtnArrow />
              </Link>
            </li>
          ))}
        </ul>

        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <Btn href="/" variant="navy" size="lg" arrow>
            Back to the home page
          </Btn>
          <Btn href={waLink(waMessages.general)} external event="whatsapp_click" variant="outline" size="lg">
            Ask us on WhatsApp
          </Btn>
        </div>
      </Shell>
    </main>
  );
}
