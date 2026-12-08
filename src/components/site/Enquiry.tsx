'use client';

import { useMemo, useState } from 'react';
import { btnClass, BtnArrow } from './ui';
import { programmes, site } from '@/lib/site';

/**
 * The enquiry form from docs/06 §12.6, with one deliberate change: it does not
 * post anywhere. It composes a WhatsApp message.
 *
 * The brief's form needs somewhere to deliver to, and the client has not given
 * an email address we trust the spelling of — it has only ever been seen in
 * small poster text. A form that silently drops a parent's enquiry is worse
 * than no form at all, and a "thanks, we'll be in touch" screen that is a lie
 * is worse again.
 *
 * So the fields are real and the submit is real: it opens WhatsApp with
 * everything typed out, which is the channel this business actually answers.
 * The parent can read the message before sending, which is also a better
 * consent story than a tick-box — there is nothing to consent to, because
 * nothing is collected. Nothing leaves the browser until they press send.
 *
 * Swap in a real POST the day an email or form service is confirmed; the field
 * list below is already the brief's.
 */
export function Enquiry() {
  const [name, setName] = useState('');
  const [child, setChild] = useState('');
  const [programme, setProgramme] = useState(programmes[0]?.title ?? '');
  const [note, setNote] = useState('');

  /* Built as the fields change so the preview below is always what will
     actually be sent — no surprise between what they read and what goes. */
  const message = useMemo(() => {
    const lines = [
      'Hello Learning Inn,',
      '',
      name ? `My name is ${name.trim()}.` : null,
      child ? `My child is ${child.trim()}.` : null,
      programme ? `I am interested in ${programme}.` : null,
      note.trim() ? `\n${note.trim()}` : null,
      '',
      'Could we arrange a diagnostic assessment?',
    ];
    /* Only the nulls go. `filter(Boolean)` would also drop the empty strings,
       which are the deliberate blank lines — the message came out as one
       unbroken block. */
    return lines.filter((l) => l !== null).join('\n');
  }, [name, child, programme, note]);

  const href = `https://wa.me/${site.whatsapp.number}?text=${encodeURIComponent(message)}`;
  const ready = name.trim().length > 0 && child.trim().length > 0;

  const field =
    'mx w-full rounded-2xl border-2 border-mx-navy/15 bg-white px-4 py-3 text-[16px] font-medium text-mx-navy outline-none transition placeholder:text-mx-ink/35 focus:border-mx-brick';

  return (
    <div className="rounded-[30px] bg-white p-7 shadow-[0_18px_50px_rgba(27,35,80,.07)] sm:p-10">
      <h2 className="mx-card-title text-[26px] text-mx-navy sm:text-[32px]">
        Send us the details
      </h2>
      <p className="mx mt-3 max-w-[52ch] text-[15px] font-medium leading-relaxed text-mx-ink/70">
        Fill this in and it writes your WhatsApp message for you. Nothing is sent
        or stored until you press the button — you will see exactly what goes.
      </p>

      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        <label className="block">
          <span className="mx mb-2 block text-[13px] font-semibold uppercase tracking-wider text-mx-ink/50">
            Your name
          </span>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Parent or guardian"
            autoComplete="name"
            className={field}
          />
        </label>

        <label className="block">
          <span className="mx mb-2 block text-[13px] font-semibold uppercase tracking-wider text-mx-ink/50">
            Your child
          </span>
          <input
            value={child}
            onChange={(e) => setChild(e.target.value)}
            placeholder="Age, and the class they are in"
            className={field}
          />
        </label>

        <label className="block sm:col-span-2">
          <span className="mx mb-2 block text-[13px] font-semibold uppercase tracking-wider text-mx-ink/50">
            Programme
          </span>
          <select
            value={programme}
            onChange={(e) => setProgramme(e.target.value)}
            className={`${field} appearance-none`}
          >
            {programmes.map((p) => (
              <option key={p.slug} value={p.title}>
                {p.title}
              </option>
            ))}
            <option value="something else">Not sure yet</option>
          </select>
        </label>

        <label className="block sm:col-span-2">
          <span className="mx mb-2 block text-[13px] font-semibold uppercase tracking-wider text-mx-ink/50">
            Anything else <span className="font-medium normal-case tracking-normal">(optional)</span>
          </span>
          <textarea
            value={note}
            onChange={(e) => setNote(e.target.value)}
            rows={3}
            placeholder="What you would like to ask, or when you are free to visit"
            className={`${field} resize-y`}
          />
        </label>
      </div>

      {/* The preview. It is the point of the whole component: the parent reads
          their own message before it leaves. */}
      <div className="mt-7 rounded-2xl border-2 border-dashed border-mx-navy/15 bg-mx-butter/50 px-5 py-4">
        <p className="mx text-[12px] font-semibold uppercase tracking-wider text-mx-ink/45">
          Your message
        </p>
        <p className="mx mt-2 whitespace-pre-line text-[15px] font-medium leading-relaxed text-mx-ink/75">
          {message}
        </p>
      </div>

      <div className="mt-7">
        {ready ? (
          <a
            href={href}
            target="_blank"
            rel="noopener"
            data-event="whatsapp_click"
            className={btnClass('brick', 'lg')}
          >
            Send on WhatsApp
            <BtnArrow />
          </a>
        ) : (
          <span
            aria-disabled="true"
            className={`${btnClass('brick', 'lg')} pointer-events-none opacity-45`}
          >
            Send on WhatsApp
            <BtnArrow />
          </span>
        )}
        {!ready && (
          <p className="mx mt-3 text-[14px] font-medium text-mx-ink/50">
            Add your name and your child’s age to continue.
          </p>
        )}
      </div>
    </div>
  );
}
