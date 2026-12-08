import Link from 'next/link';
import { Shell, Logo } from './ui';
import { IconInstagram } from './icons';
import { site, telLink, waLink, waMessages } from '@/lib/site';

const COLUMNS = [
  {
    title: 'Programmes',
    links: [
      { href: '/aitchison-preparation', label: 'Aitchison Preparation' },
      { href: '/programmes/school-readiness', label: 'School Readiness' },
      { href: '/programmes/homework-help', label: 'Homework Help' },
      { href: '/programmes/o-a-level', label: 'O and A Level' },
      { href: '/programmes/english-ielts', label: 'English and IELTS' },
      { href: '/programmes/summer-camp', label: 'Summer Camp' },
    ],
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

export function SiteFooter() {
  const year = new Date().getFullYear();
  const hours = site.hours;

  return (
    <footer className="border-t border-line bg-white pb-24 pt-14 sm:pb-14">
      <Shell>
        <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr_1fr_1fr]">
          <div>
            <Logo className="h-9" />
            <p className="mt-5 max-w-[34ch] text-[15px] leading-relaxed text-ink-muted">
              Our mission is to give every child a confident start — and the
              preparation to match their ambition.
            </p>
            <p className="mt-5 text-lg font-extrabold text-brand">
              Faith · Hard work · Success
            </p>
          </div>

          {COLUMNS.map((col) => (
            <div key={col.title}>
              <h2 className="text-[13px] font-extrabold text-ink">{col.title}</h2>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="text-[15px] text-ink-muted transition-colors hover:text-teal">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h2 className="text-[13px] font-extrabold text-ink">Visit us</h2>
            <ul className="mt-4 space-y-2.5 text-[15px] text-ink-muted">
              <li>
                <a
                  href={site.address.directionsUrl}
                  target="_blank" rel="noopener" data-event="directions_click"
                  className="transition-colors hover:text-teal"
                >
                  {site.address.street}<br />{site.address.locality} {site.address.postalCode}
                </a>
              </li>
              <li>
                <a href={telLink} data-event="call_click" className="transition-colors hover:text-teal">
                  {site.phone.display}
                </a>
              </li>
              <li>
                <a
                  href={waLink(waMessages.general)}
                  target="_blank" rel="noopener" data-event="whatsapp_click"
                  className="transition-colors hover:text-teal"
                >
                  WhatsApp us
                </a>
              </li>
              {hours.lines.map((line) => (
                <li key={line} className="text-ink-muted/80">{line}</li>
              ))}
              <li className="pt-2">
                <a
                  href={site.social.instagram}
                  target="_blank" rel="noopener"
                  className="inline-flex items-center gap-2 font-bold text-ink transition-colors hover:text-teal"
                >
                  <IconInstagram size={18} /> Instagram
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-t border-line pt-6 text-[13px] text-ink-muted">
          <p>© {year} Learning Inn. {site.disclaimer}</p>
          <Link href="/privacy" className="transition-colors hover:text-teal">
            Privacy and photo policy
          </Link>
        </div>
      </Shell>
    </footer>
  );
}
