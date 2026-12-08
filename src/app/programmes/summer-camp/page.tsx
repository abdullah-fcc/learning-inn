import type { Metadata } from 'next';
import { Band, Shell, Btn } from '@/components/site/ui';
import {
  PageHero, SectionHead, ColourCard, Ask, PageFaq, PlainCard, Split,
} from '@/components/site/page';
import { CtaBand } from '@/components/site/CtaBand';
import { photos } from '@/lib/photos';
import { faqPick, waLink, waMessages } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Summer Camp for Kids in Lahore',
  description:
    'A summer of learning and play for boys and girls aged 3 to 14 on Upper Mall, Lahore. See dates, timings and fees.',
  alternates: { canonical: '/programmes/summer-camp' },
};

/* Everything factual on this page is 2026 and written in the past tense,
   because that is the only camp that has happened. docs/06 §10 says the
   out-of-season page should show "2027 dates coming soon" with a reminder
   request, which is what the <Ask> below is. The three words are the poster's
   own (S2, 14 May 2026). */
const THREE = [
  { title: 'Engage', body: 'Reading, worksheets and games that keep the term’s habits going without it feeling like term.' },
  { title: 'Explore', body: 'Art, making and activities a school timetable never has room for.' },
  { title: 'Evolve', body: 'Six weeks of small steps, so September does not start from a standstill.' },
];

export default function Page() {
  return (
    <main>
      <PageHero
        art={2}
        kicker="Engage · Explore · Evolve"
        title="Summer Camp"
        intro="A summer of learning and play for boys and girls aged 3 to 14, at the centre on Upper Mall."
        actions={
          <Btn href={waLink(waMessages.summerCamp)} external event="whatsapp_click" size="lg" arrow>
            Tell me when 2027 opens
          </Btn>
        }
      />

      <Band tone="cream">
        <Shell>
          <SectionHead
            kicker="What happens"
            title="Three words, six weeks"
          />
          <div className="mt-12 grid gap-5 lg:grid-cols-3">
            {THREE.map((t, i) => (
              <ColourCard key={t.title} skin={i} title={t.title}>
                {t.body}
              </ColourCard>
            ))}
          </div>
        </Shell>
      </Band>

      <Split photo={{ src: photos.childrenBooks.src, alt: photos.childrenBooks.alt }} flip tone="butter">
        <SectionHead
          align="left"
          kicker="How 2026 ran"
          title="Last summer, for reference"
          intro="We have run this once. Rather than describe a 2027 camp that is not booked yet, here is exactly what the 2026 one was."
        />
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          <PlainCard title="Dates">
            From 1 June 2026, Monday to Friday, 2:00–5:00 PM.
          </PlainCard>
          <PlainCard title="Ages and fee">
            Boys and girls aged 3 to 14. PKR 10,000 per week.
          </PlainCard>
        </div>
      </Split>

      <Band tone="cream">
        <Shell>
          <div className="mx-auto max-w-3xl">
            <Ask
              title="2027 dates and fee"
              message={waMessages.summerCamp}
              label="Put me on the list"
            >
              Not set yet. Send us a message and we will come back to you with the
              dates, times and fee as soon as they are — rather than you checking
              this page every few weeks.
            </Ask>
          </div>
        </Shell>
      </Band>

      <PageFaq
        title="Summer Camp questions"
        items={faqPick(
          'How much was the 2026 summer camp?',
          'Do you teach girls and boys?',
          'What ages do you teach?',
          "How do you use children's photos?",
          'Where are you?',
        )}
      />

      <CtaBand />
    </main>
  );
}
