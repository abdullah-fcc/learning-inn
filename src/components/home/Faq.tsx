'use client';

import { useState } from 'react';
import { Section, Shell, H2, ArrowLink } from '../ui';
import { IconPlus, IconMinus, IconChevronDown } from '../icons';
import { faqTabs, waLink, waMessages } from '@/lib/site';

export function Faq() {
  const [tab, setTab] = useState(0);
  const [open, setOpen] = useState<string | null>(null);
  const current = faqTabs[tab];

  return (
    <Section tone="white" id="faq">
      <Shell>
        <div className="mx-auto max-w-2xl text-center">
          <H2>Questions parents ask</H2>
        </div>

        <div className="mt-8 sm:hidden">
          <label className="relative block">
            <span className="sr-only">Choose a topic</span>
            <select
              value={tab}
              onChange={(e) => { setTab(Number(e.target.value)); setOpen(null); }}
              className="min-h-12 w-full appearance-none rounded-full border-2 border-line bg-white pl-5 pr-11 text-base font-bold"
            >
              {faqTabs.map((t, i) => <option key={t.id} value={i}>{t.label}</option>)}
            </select>
            <IconChevronDown size={18} className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-ink-muted" />
          </label>
        </div>

        <div role="tablist" aria-label="FAQ topics" className="mt-8 hidden flex-wrap justify-center gap-2 sm:flex">
          {faqTabs.map((t, i) => (
            <button
              key={t.id}
              type="button"
              role="tab"
              id={`faq-tab-${t.id}`}
              aria-selected={i === tab}
              aria-controls={`faq-panel-${t.id}`}
              tabIndex={i === tab ? 0 : -1}
              onClick={() => { setTab(i); setOpen(null); }}
              onKeyDown={(e) => {
                if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
                e.preventDefault();
                const next = e.key === 'ArrowRight'
                  ? (tab + 1) % faqTabs.length
                  : (tab - 1 + faqTabs.length) % faqTabs.length;
                setTab(next); setOpen(null);
                document.getElementById(`faq-tab-${faqTabs[next].id}`)?.focus();
              }}
              className={`min-h-11 rounded-full border-2 px-5 text-[15px] font-bold transition ${
                i === tab ? 'border-brand bg-brand text-white' : 'border-line bg-white hover:border-ink/25'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div
          role="tabpanel"
          id={`faq-panel-${current.id}`}
          aria-labelledby={`faq-tab-${current.id}`}
          className="mx-auto mt-8 max-w-3xl space-y-3"
        >
          {current.questions.map((q, qi) => {
            const key = `${current.id}-${qi}`;
            const isOpen = open === key;
            return (
              <div key={key} className={`rounded-[20px] border-2 bg-white transition ${isOpen ? 'border-teal' : 'border-line'}`}>
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`${key}-answer`}
                    onClick={() => setOpen(isOpen ? null : key)}
                    className="flex min-h-16 w-full items-center justify-between gap-4 px-5 py-4 text-left text-[16px] font-bold leading-snug sm:text-[17px]"
                  >
                    <span>{q.q}</span>
                    <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-full ${isOpen ? 'bg-teal text-white' : 'bg-soft text-ink'}`}>
                      {isOpen ? <IconMinus size={16} /> : <IconPlus size={16} />}
                    </span>
                  </button>
                </h3>
                <div id={`${key}-answer`} hidden={!isOpen} className="px-5 pb-5">
                  <p className="max-w-[66ch] text-[15px] leading-relaxed text-ink-muted">{q.a}</p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-8 flex flex-col items-center gap-3 text-center">
          <ArrowLink href={waLink(waMessages.general)} external event="whatsapp_click">
            Ask us anything on WhatsApp
          </ArrowLink>
        </div>
      </Shell>
    </Section>
  );
}
