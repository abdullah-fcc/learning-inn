import type { Metadata } from 'next';
import { Band, Shell, Btn } from '@/components/site/ui';
import { PageHero, SectionHead, PageFaq, PlainCard } from '@/components/site/page';
import { CtaBand } from '@/components/site/CtaBand';
import { IconWhatsApp, IconPhone, IconPin, IconClock, IconInstagram } from '@/components/icons';
import { faqPick, site, telLink, waLink, waMessages } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Contact Learning Inn · Upper Mall, Lahore',
  description:
    '9 Street B, Upper Mall Scheme, Lahore. Call or WhatsApp 0345 4450900. Opening hours, directions and the map.',
  alternates: { canonical: '/contact' },
};

/* docs/06 §13 plans three cards: WhatsApp, Call and Email. Email is gone — the
   address has only ever been seen in small poster text and was never confirmed,
   so publishing it risks sending parents' enquiries into a mistyped inbox.
   Facebook is gone for the same reason (M17). Both are noted under `open` in
   site.json and drop straight in once confirmed. */

const CARDS = [
  {
    Icon: IconWhatsApp,
    title: 'WhatsApp',
    value: site.whatsapp.display,
    body: 'The fastest way to reach us. Hina answers it herself.',
    href: waLink(waMessages.general),
    external: true,
    event: 'whatsapp_click',
    label: 'Open WhatsApp',
    skin: 'bg-mx-grass text-white',
  },
  {
    Icon: IconPhone,
    title: 'Call',
    value: site.phone.display,
    body: 'Best between 2:00 and 7:00 PM, Monday to Friday.',
    href: telLink,
    external: false,
    event: 'call_click',
    label: 'Call now',
    skin: 'bg-mx-teal text-white',
  },
  {
    Icon: IconPin,
    title: 'Visit',
    value: site.address.street,
    body: `${site.address.locality} ${site.address.postalCode} — minutes from Aitchison College.`,
    href: site.address.directionsUrl,
    external: true,
    event: 'directions_click',
    label: 'Get directions',
    skin: 'bg-mx-brick text-white',
  },
];

export default function Page() {
  return (
    <main>
      <PageHero
        art={2}
        kicker="Upper Mall, Lahore"
        title="Contact and visit"
        intro="Message us, call us, or come and see the room your child would be taught in. You are welcome to visit before you decide anything."
        actions={
          <>
            <Btn href={waLink(waMessages.general)} external event="whatsapp_click" size="lg" arrow>
              Message us on WhatsApp
            </Btn>
            <Btn href={site.address.directionsUrl} external event="directions_click" variant="outline" size="lg">
              Get directions
            </Btn>
          </>
        }
      />

      <Band tone="cream">
        <Shell>
          <div className="grid gap-5 lg:grid-cols-3">
            {CARDS.map((c) => (
              <div key={c.title} className={`flex flex-col rounded-[26px] px-7 py-8 ${c.skin}`}>
                <span className="grid h-12 w-12 place-items-center rounded-full bg-white/20">
                  <c.Icon size={22} />
                </span>
                <h2 className="mx-card-title mt-5 text-[26px] text-mx-sun sm:text-[30px]">{c.title}</h2>
                <p className="mx mt-2 text-[17px] font-semibold">{c.value}</p>
                <p className="mx mt-3 flex-1 text-[15px] font-medium leading-relaxed text-white/85">
                  {c.body}
                </p>
                <div className="mt-6">
                  <Btn href={c.href} external={c.external} event={c.event} variant="white" arrow>
                    {c.label}
                  </Btn>
                </div>
              </div>
            ))}
          </div>
        </Shell>
      </Band>

      <Band tone="butter">
        <Shell>
          <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-16">
            <div>
              <SectionHead
                align="left"
                kicker="When we are open"
                title="Afternoons, Monday to Friday"
                intro="Classes run through the afternoon and early evening. If you want to come and look round, any of those hours works — a message first means Hina is free when you arrive."
              />

              <ul className="mx mt-8 space-y-4 text-[16px] font-medium">
                {site.hours.lines.map((line) => (
                  <li key={line} className="flex gap-3">
                    <IconClock size={20} className="mt-0.5 shrink-0 text-mx-brick" />
                    <span>{line}</span>
                  </li>
                ))}
                <li className="flex gap-3">
                  <IconPin size={20} className="mt-0.5 shrink-0 text-mx-brick" />
                  <a
                    href={site.address.directionsUrl}
                    target="_blank"
                    rel="noopener"
                    data-event="directions_click"
                    className="transition hover:text-mx-brick"
                  >
                    {site.address.full}
                  </a>
                </li>
                <li className="flex gap-3">
                  <IconInstagram size={20} className="mt-0.5 shrink-0 text-mx-brick" />
                  <a
                    href={site.social.instagram}
                    target="_blank"
                    rel="noopener"
                    className="transition hover:text-mx-brick"
                  >
                    Follow on Instagram
                  </a>
                </li>
              </ul>
            </div>

            <div className="grid gap-4">
              <PlainCard title="One centre only">
                9 Street B, Upper Mall Scheme is the only Learning Inn. If you
                have been told about a second branch, it is not ours.
              </PlainCard>
              <PlainCard title="In person only">
                We do not teach online or at your home. Everything happens in the
                room on Upper Mall.
              </PlainCard>
              <PlainCard title="Getting here">
                A few minutes from Mall Road and a short run from Gulberg. Tap
                “Get directions” above and Google Maps will take you to the door.
              </PlainCard>
            </div>
          </div>
        </Shell>
      </Band>

      {/* The map, embedded last so it never pushes the phone number below the
          fold. No API key: this is the plain Maps embed endpoint, which takes
          a query string and needs no account. */}
      <section className="bg-mx-cream pb-16 sm:pb-20">
        <Shell>
          <div className="overflow-hidden rounded-[30px] border-[5px] border-mx-navy">
            <iframe
              title="Learning Inn on the map"
              src={`https://maps.google.com/maps?q=${site.address.geo.lat},${site.address.geo.lng}&z=16&output=embed`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="block h-[320px] w-full sm:h-[440px]"
            />
          </div>
        </Shell>
      </section>

      <PageFaq
        title="Before you visit"
        items={faqPick(
          'Where are you?',
          'What are your opening hours?',
          'How do I book?',
          'Do you offer online classes?',
          'What ages do you teach?',
        )}
      />

      <CtaBand />
    </main>
  );
}
