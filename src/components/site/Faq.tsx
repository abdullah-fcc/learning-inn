'use client';

import { useState } from 'react';
import { Band, Shell, Shout, Btn, ArrowLink } from './ui';
import { IconChevronDown } from '../icons';
import { faqTabs, waLink, waMessages } from '@/lib/site';

/* Every topic's questions in one list, in topic order, so questions about the
   same thing still sit together without needing a tab strip above them. */
const QUESTIONS = faqTabs.flatMap((t) =>
  t.questions.map((q) => ({ ...q, topic: t.label })),
);

/** How many show before the viewer asks for the rest. */
const FIRST = 5;

export function Faq() {
  const [open, setOpen] = useState<string | null>(QUESTIONS[0]?.q ?? null);
  const [all, setAll] = useState(false);
  const shown = all ? QUESTIONS : QUESTIONS.slice(0, FIRST);

  return (
    <Band tone="cream" id="faq">
      <Shell>
        {/* The white panel, inset on the page colour the way the reference's
            is — and the way the footer's already is on this site. */}
        <div className="relative rounded-[40px] bg-white px-5 py-14 shadow-[0_18px_50px_rgba(27,35,80,.07)] sm:px-12 sm:py-20 lg:py-24">
          <div className="relative mx-auto max-w-3xl">
            <div className="text-center">
              <p className="mx mb-3 text-[13px] font-semibold uppercase tracking-[0.14em] text-mx-brick">
                FAQ
              </p>
              <Shout color="navy" className="!text-[32px] sm:!text-[44px] lg:!text-[52px]">
                Questions parents ask
              </Shout>
              <p className="mx mx-auto mt-5 max-w-xl text-[16px] font-medium leading-relaxed text-mx-ink/70 sm:text-[17px]">
                The things families ask us most, answered. If yours is not here,
                send it over on WhatsApp and we will answer it properly.
              </p>
            </div>

            <div className="mt-12">
              {shown.map((q) => {
                const isOpen = open === q.q;
                const id = q.q.toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 40);
                return (
                  <div key={q.q} className="border-b-[2px] border-mx-navy/10">
                    <h3>
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={`faq-${id}`}
                        onClick={() => setOpen(isOpen ? null : q.q)}
                        className="mx group flex w-full items-center justify-between gap-5 py-5 text-left text-[17px] font-semibold leading-snug text-mx-navy transition hover:text-mx-brick sm:text-[19px]"
                      >
                        {q.q}
                        <span
                          className={`grid h-9 w-9 shrink-0 place-items-center rounded-full transition duration-300 ${
                            isOpen ? 'rotate-180 bg-mx-brick text-white' : 'bg-mx-butter text-mx-navy group-hover:bg-mx-sun'
                          }`}
                        >
                          <IconChevronDown size={17} />
                        </span>
                      </button>
                    </h3>

                    {/* 0fr → 1fr animates the height without measuring it, and
                        without pulling in an accordion library for the one
                        thing a plain `hidden` cannot do. */}
                    <div
                      id={`faq-${id}`}
                      aria-hidden={!isOpen}
                      className={`grid transition-all duration-300 ease-out ${
                        isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                      }`}
                    >
                      <div className="overflow-hidden">
                        <p className="mx max-w-[68ch] pb-6 pr-12 text-[15px] font-medium leading-relaxed text-mx-ink/75 sm:text-[16px]">
                          {q.a}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {QUESTIONS.length > FIRST && (
              <div className="mt-9 text-center">
                <Btn
                  variant="outline"
                  ariaExpanded={all}
                  onClick={() => {
                    // Collapsing while a hidden question is the open one would
                    // leave the panel holding an open item nobody can see.
                    if (all && !QUESTIONS.slice(0, FIRST).some((q) => q.q === open)) setOpen(null);
                    setAll(!all);
                  }}
                >
                  {all ? 'View fewer' : `View more (${QUESTIONS.length - FIRST})`}
                  <IconChevronDown size={16} className={all ? 'rotate-180 transition-transform' : 'transition-transform'} />
                </Btn>
              </div>
            )}

            <div className="mt-10 flex flex-col items-center gap-3 text-center">
              <ArrowLink
                href={waLink(waMessages.general)}
                external
                event="whatsapp_click"
                className="!text-mx-brick hover:!text-mx-navy"
              >
                Ask us anything on WhatsApp
              </ArrowLink>
            </div>
          </div>
        </div>
      </Shell>
    </Band>
  );
}
