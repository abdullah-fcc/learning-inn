'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Logo, Btn } from './ui';
import { IconMenuBars, IconPhone, IconChevronDown } from './icons';
import { site, telLink, waLink, waMessages } from '@/lib/site';

const PROGRAMMES = [
  { href: '/aitchison-preparation', label: 'Aitchison Preparation', note: 'The entrance test course' },
  { href: '/programmes/school-readiness', label: 'School Readiness', note: 'Ages 3–5' },
  { href: '/programmes/homework-help', label: 'Homework Help', note: 'Preschool to O Level' },
  { href: '/programmes/o-a-level', label: 'O and A Level', note: 'Older students' },
  { href: '/programmes/english-ielts', label: 'English and IELTS', note: 'Children, teens, adults' },
  { href: '/programmes/summer-camp', label: 'Summer Camp', note: 'Ages 3–14' },
];

const LINKS = [
  { href: '/about', label: 'About' },
  { href: '/reviews', label: 'Reviews' },
  { href: '/admissions', label: 'Admissions' },
  { href: '/contact', label: 'Contact' },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => { document.body.style.overflow = prev; window.removeEventListener('keydown', onKey); };
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-wide items-center gap-4 px-5 sm:h-[72px] sm:px-8">
        <Link href="/" aria-label="Learning Inn — home" className="shrink-0">
          <Logo priority className="h-7 sm:h-8" />
        </Link>

        {/* Desktop nav */}
        <nav aria-label="Main" className="ml-8 hidden items-center gap-1 lg:flex">
          <div
            className="relative"
            onMouseEnter={() => setMenuOpen(true)}
            onMouseLeave={() => setMenuOpen(false)}
          >
            <button
              type="button"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((v) => !v)}
              className="flex items-center gap-1.5 rounded-full px-3.5 py-2 text-[15px] font-bold text-ink transition-colors hover:text-teal"
            >
              Programmes
              <IconChevronDown size={15} className={menuOpen ? 'rotate-180 transition-transform' : 'transition-transform'} />
            </button>
            {menuOpen && (
              <div className="absolute left-0 top-full w-[330px] pt-2">
                <ul className="rounded-2xl border border-line bg-white p-2 shadow-[0_12px_32px_rgba(25,32,63,.12)]">
                  {PROGRAMMES.map((p) => (
                    <li key={p.href}>
                      <Link
                        href={p.href}
                        onClick={() => setMenuOpen(false)}
                        className="block rounded-xl px-3.5 py-2.5 transition-colors hover:bg-soft"
                      >
                        <span className="block text-[15px] font-bold">{p.label}</span>
                        <span className="block text-[13px] text-ink-muted">{p.note}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="rounded-full px-3.5 py-2 text-[15px] font-bold text-ink transition-colors hover:text-teal"
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-2 sm:gap-3">
          <a
            href={telLink}
            data-event="call_click"
            className="hidden items-center gap-2 text-[15px] font-bold text-ink transition-colors hover:text-teal xl:flex"
          >
            <IconPhone size={17} /> {site.phone.display}
          </a>
          {/* Wrapped rather than given `hidden`: Btn's own `inline-flex` would
              win the display conflict. Below 640px the sticky bar carries this. */}
          <span className="hidden sm:block">
            <Btn href={waLink(waMessages.assessment)} external event="whatsapp_click" variant="teal">
              Book assessment
            </Btn>
          </span>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="grid h-11 w-11 place-items-center rounded-full text-ink transition-colors hover:bg-soft lg:hidden"
          >
            <IconMenuBars open={open} />
            <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div id="mobile-menu" hidden={!open} className="fixed inset-x-0 bottom-0 top-16 z-50 overflow-y-auto bg-white lg:hidden">
        <div className="px-5 pb-12 pt-6 sm:px-8">
          <p className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-ink-muted">Programmes</p>
          <ul className="mt-3 space-y-1">
            {PROGRAMMES.map((p) => (
              <li key={p.href}>
                <Link href={p.href} onClick={() => setOpen(false)} className="block rounded-xl py-2.5 text-lg font-bold">
                  {p.label}
                </Link>
              </li>
            ))}
          </ul>

          <p className="mt-8 text-[11px] font-extrabold uppercase tracking-[0.18em] text-ink-muted">Learning Inn</p>
          <ul className="mt-3 space-y-1">
            {LINKS.map((l) => (
              <li key={l.href}>
                <Link href={l.href} onClick={() => setOpen(false)} className="block rounded-xl py-2.5 text-lg font-bold">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-8 grid gap-3">
            <Btn href={waLink(waMessages.assessment)} external event="whatsapp_click" variant="teal" size="lg" className="w-full">
              Book a diagnostic assessment
            </Btn>
            <a href={telLink} data-event="call_click" className="inline-flex items-center justify-center gap-2 py-2 font-bold text-ink-muted">
              <IconPhone size={17} /> {site.phone.display}
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
