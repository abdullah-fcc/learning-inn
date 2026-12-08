'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { IconMenuBars, IconChevronDown, IconWhatsApp, IconPhone } from '../icons';
import { site, programmes, telLink, waLink, waMessages } from '@/lib/site';
import { Shell, Btn } from './ui';

/* Programmes gets the reveal panel; these are the flat links beside it.
   docs/06 lists Aitchison Prep here too, but it is the first item inside the
   Programmes panel, so putting it in both places only makes the pill wider. */
const LINKS = [
  { href: '/about', label: 'About' },
  { href: '/reviews', label: 'Reviews' },
  { href: '/admissions', label: 'Admissions' },
  { href: '/contact', label: 'Contact' },
];

/** Floating pill navigation, carried over the illustration. */
export function Header() {
  const [open, setOpen] = useState(false);
  const [drop, setDrop] = useState(false);
  /* The bar has no background of its own, at any scroll position. It used to
     fade a tinted backdrop in past 40px, but that band cut a visible edge
     across the programme cards as they scrolled under it. The floating pills
     carry their own white, so they stay legible without it. */

  /* The reveal card is not a child of the trigger — it lives in its own fixed
     layer under the header, so the nav pill can sit on top of it the way the
     reference has it. That means the pointer crosses out of the card and onto
     the header whenever it travels back up to the button, which fires
     `mouseleave` on the card. The short delay lets the button's `mouseenter`
     cancel that close before it lands. */
  const closeTimer = useRef<number | null>(null);
  const cancelClose = useCallback(() => {
    if (closeTimer.current !== null) window.clearTimeout(closeTimer.current);
    closeTimer.current = null;
  }, []);
  const openDrop = useCallback(() => { cancelClose(); setDrop(true); }, [cancelClose]);
  const closeDrop = useCallback((delay = 140) => {
    cancelClose();
    closeTimer.current = window.setTimeout(() => setDrop(false), delay);
  }, [cancelClose]);

  useEffect(() => cancelClose, [cancelClose]);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => { document.body.style.overflow = prev; window.removeEventListener('keydown', onKey); };
  }, [open]);

  useEffect(() => {
    if (!drop) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') { cancelClose(); setDrop(false); } };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [drop, cancelClose]);

  return (
    <>
      {/* A white veil behind the reveal, not a dim one: the page washes out
          rather than darkens, and it catches the click that closes the card.
          It sits outside the trigger so that moving the pointer onto it
          counts as leaving the menu. */}
      <div
        onClick={() => closeDrop(0)}
        aria-hidden
        className={`fixed inset-0 z-40 hidden bg-white transition-opacity duration-300 lg:block ${
          drop ? 'opacity-40' : 'pointer-events-none opacity-0'
        }`}
      />

      <header
        className="pointer-events-none fixed inset-x-0 top-0 z-50"
      >
        {/* The same <Shell> every section uses, so the logo starts exactly
            where section content starts. It used to be its own container —
            max-w-[1480px] with px-4/sm:px-7 against Shell's max-w-[1760px]
            with px-5/sm:px-8/lg:px-12 — which matched by luck up to about
            1570px and then drifted: at 1728 the logo sat 104px inside the
            first card below it, and from 2048 up the gap settled at 120px. */}
        <Shell className="flex items-center gap-4 py-4 sm:py-5">
          {/* "/" — this design used to live at /variant/maxima and the logo
              still pointed there after it became the home page, so clicking it
              went to a route that no longer exists. */}
          <Link
            href="/"
            aria-label="Learning Inn — home"
            className="pointer-events-auto shrink-0"
          >
            <Image src="/logo-wordmark.png" alt="Learning Inn" width={1169} height={254} priority className="h-8 w-auto sm:h-9" />
          </Link>

          <div className="ml-auto flex items-center gap-2.5">
            {/* The white pill holding the links. While the reveal is open it
                takes the cream the reference gives it: the card behind it is
                white, and a white pill on a white card disappears. */}
            <nav
              aria-label="Main"
              /* h-14 on all three pieces of chrome — the pill, the CTA and
                 the WhatsApp button. The pill happened to land on 56 from its
                 padding while the other two were 50; stating the height means
                 a type or padding change cannot pull them apart again. */
              className={`pointer-events-auto hidden h-14 items-center rounded-full px-3 shadow-[0_4px_18px_rgba(25,32,63,.10)] transition-colors duration-300 lg:flex ${
                drop ? 'bg-mx-cream' : 'bg-white'
              }`}
            >
              <div onMouseEnter={openDrop} onMouseLeave={() => closeDrop()}>
                <button
                  type="button"
                  aria-expanded={drop}
                  aria-controls="mx-programmes"
                  onClick={() => (drop ? closeDrop(0) : openDrop())}
                  className="mx flex h-10 items-center gap-1.5 rounded-full px-4 text-[17px] font-medium text-mx-navy transition hover:text-mx-brick"
                >
                  Programmes
                  <IconChevronDown size={14} className={drop ? 'rotate-180 transition-transform' : 'transition-transform'} />
                </button>

                {/* ---------------------------------------------------------
                    The reveal: one white card swung down from the top-right
                    corner of the screen, carrying the names at display size.
                    It is fixed to the viewport but kept here, inside the
                    trigger, so the names follow the button in the tab order
                    and the pointer stays in the trigger's subtree on its way
                    down into them. Geometry and motion: .mx-reveal in
                    globals.css.
                    --------------------------------------------------------- */}
                <div id="mx-programmes" className="mx-reveal" data-open={drop}>
                  <ul>
                    {programmes.map((p, i) => (
                      <li key={p.slug}>
                        <Link
                          href={p.href}
                          onClick={() => { cancelClose(); setDrop(false); }}
                          /* Leading is crushed by .mx-display so the names
                             stack as one block of type, as the reference's do. */
                          className="mx-reveal-item mx-display block w-fit whitespace-nowrap text-[clamp(30px,3.6vw,56px)] text-mx-brick transition-[color,transform] duration-200 hover:translate-x-2 hover:text-mx-navy"
                          style={{ transitionDelay: drop ? `${90 + i * 45}ms` : '0ms' }}
                        >
                          {p.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {LINKS.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  className="mx flex h-10 items-center rounded-full px-4 text-[17px] font-medium text-mx-navy transition hover:text-mx-brick"
                >
                  {l.label}
                </Link>
              ))}
            </nav>

            {/* The CTA is in the bar at every width now that the page has no
                bottom call bar — a pill and a round button on the right, the
                shape the reference uses on a phone. It is shorter and shorter-
                named below sm so that it and the burger fit beside the logo
                on a 360px screen without the row wrapping.

                The wrapper is still here because `hidden`/`h-12` cannot
                simply be passed into Btn: its base class already sets a
                display and a height, and Tailwind resolves two utilities of
                the same kind by their order in the stylesheet rather than in
                the class attribute. */}
            <span className="pointer-events-auto inline-flex">
              <Btn
                href={waLink(waMessages.assessment)}
                external
                event="whatsapp_click"
                className="!min-h-0 h-12 !px-5 !text-[15px] shadow-[0_4px_18px_rgba(25,32,63,.10)] sm:h-14 sm:!px-7 sm:!text-[17px]"
              >
                <span className="sm:hidden">Book</span>
                <span className="hidden sm:inline">Book assessment</span>
              </Btn>
            </span>

            <a
              href={waLink(waMessages.general)}
              target="_blank" rel="noopener" data-event="whatsapp_click"
              aria-label={`WhatsApp Learning Inn on ${site.whatsapp.display}`}
              className={`pointer-events-auto hidden h-14 w-14 place-items-center rounded-full text-mx-navy shadow-[0_4px_18px_rgba(25,32,63,.10)] transition hover:bg-mx-navy hover:text-white sm:grid ${
                drop ? 'bg-mx-cream' : 'bg-white'
              }`}
            >
              <IconWhatsApp size={24} />
            </a>

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mx-menu"
              className="pointer-events-auto grid h-12 w-12 place-items-center rounded-full bg-white text-mx-navy shadow-[0_4px_18px_rgba(25,32,63,.10)] lg:hidden"
            >
              <IconMenuBars open={open} />
              <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
            </button>
          </div>
        </Shell>
      </header>

      {/* Mobile menu */}
      <div id="mx-menu" hidden={!open} className="fixed inset-0 z-40 overflow-y-auto bg-mx-butter lg:hidden">
        <div className="px-5 pb-16 pt-24 sm:px-8">
          <ul className="space-y-1">
            {[...programmes.map((p) => ({ href: p.href, label: p.title })), ...LINKS].map((l) => (
              <li key={l.href}>
                <Link href={l.href} onClick={() => setOpen(false)} className="mx-display block py-2.5 text-2xl text-mx-navy">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <Btn
            href={waLink(waMessages.assessment)}
            external
            event="whatsapp_click"
            size="lg"
            arrow
            className="mt-8 !flex w-full"
          >
            Book a diagnostic assessment
          </Btn>
          <a href={telLink} data-event="call_click" className="mx mt-4 flex items-center justify-center gap-2 font-semibold text-mx-navy">
            <IconPhone size={17} /> {site.phone.display}
          </a>
        </div>
      </div>
    </>
  );
}
