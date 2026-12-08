import type { Metadata } from 'next';
import { Band, Shell, Btn } from '@/components/site/ui';
import { PageHero, SectionHead, Ask, PageFaq, PlainCard } from '@/components/site/page';
import { CtaBand } from '@/components/site/CtaBand';
import { faqPick, waLink, waMessages } from '@/lib/site';

export const metadata: Metadata = {
  title: 'English Courses and IELTS Preparation',
  description:
    'English for children, and IELTS preparation for teens and adults, on Upper Mall, Lahore.',
  alternates: { canonical: '/programmes/english-ielts' },
};

/**
 * Same treatment as O and A Level, and for the same reason: the client's answer
 * to question 12 was "in progress". IELTS in particular is a page where a wrong
 * claim costs someone money — band targets, test dates, whether we do Academic
 * or General — so none of it is here until it is confirmed.
 *
 * The one real fact kept from docs/06 §9 is that vocabulary sessions for
 * children have run (S2, 23 Sep 2026); it is written in the past tense.
 */
export default function Page() {
  return (
    <main>
      <PageHero
        art={0}
        kicker="Coming soon"
        title="English and IELTS"
        intro="English for children, and IELTS preparation for teens and adults. Both are being set up — tell us what you need and we will tell you when it opens."
        actions={
          <Btn href={waLink(waMessages.english)} external event="whatsapp_click" size="lg" arrow>
            Register your interest
          </Btn>
        }
      />

      <Band tone="cream">
        <Shell>
          <div className="mx-auto max-w-3xl">
            <div className="grid gap-5 sm:grid-cols-2">
              <PlainCard title="English for children">
                Vocabulary sessions for younger children have run at the centre
                before, alongside the reading and creative writing that the
                Aitchison course already covers.
              </PlainCard>
              <PlainCard title="IELTS">
                Preparation for teens and adults is planned. Nothing about
                levels, modules or test booking is confirmed yet, so this page
                does not state any of it.
              </PlainCard>
            </div>

            <div className="mt-10">
              <Ask
                title="Levels, timings and who teaches"
                message={waMessages.english}
                label="Ask about English or IELTS"
              >
                Send us the age of the student and what the English is for —
                school, an exam, or work — and we will tell you honestly whether
                we can help now or whether you should wait for the course to open.
              </Ask>
            </div>
          </div>
        </Shell>
      </Band>

      <Band tone="butter">
        <Shell>
          <SectionHead
            title="English is already in the Aitchison course"
            intro="Reading, writing, comprehension, creative writing, grammar and vocabulary are five of the areas entrance test preparation covers. For a child preparing for the test, that is the page to read."
          />
          <div className="mt-9 flex justify-center">
            <Btn href="/aitchison-preparation" variant="navy" size="lg" arrow>
              Aitchison preparation
            </Btn>
          </div>
        </Shell>
      </Band>

      <PageFaq
        title="Before you ask"
        items={faqPick(
          'What does the preparation cover?',
          'What ages do you teach?',
          'Do you offer online classes?',
          'What are your opening hours?',
        )}
      />

      <CtaBand />
    </main>
  );
}
