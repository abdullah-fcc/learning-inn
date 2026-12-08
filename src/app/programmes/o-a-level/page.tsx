import type { Metadata } from 'next';
import { Band, Shell, Btn } from '@/components/site/ui';
import { PageHero, SectionHead, Ask, PageFaq, PlainCard } from '@/components/site/page';
import { CtaBand } from '@/components/site/CtaBand';
import { faqPick, waLink, waMessages } from '@/lib/site';

export const metadata: Metadata = {
  title: 'O and A Level Tuition near Gulberg',
  description:
    'O and A Level coaching on Upper Mall, Lahore, close to Gulberg and Mall Road. Tell us your subject on WhatsApp.',
  alternates: { canonical: '/programmes/o-a-level' },
};

/**
 * Deliberately the shortest page on the site.
 *
 * docs/06 §8 says it "stays short and honest until details arrive", and the
 * client's answer to question 11 was that O and A Level is in progress. So
 * there is no subject list, no board, no timetable and no claim about who
 * teaches it — naming Cambridge or Edexcel here would be inventing the
 * business. What the page does instead is take the enquiry, because a student
 * who found it by searching for a subject is exactly who we want to hear from.
 */
export default function Page() {
  return (
    <main>
      <PageHero
        art={1}
        kicker="Coming soon"
        title="O and A Level coaching"
        intro="We are setting this up now. Tell us your subject and we will come back to you with timings as soon as it opens."
        actions={
          <Btn href={waLink(waMessages.oaLevel)} external event="whatsapp_click" size="lg" arrow>
            Tell us your subject
          </Btn>
        }
      />

      <Band tone="cream">
        <Shell>
          <div className="mx-auto max-w-3xl">
            <Ask
              title="Subjects, boards and timings"
              message={waMessages.oaLevel}
              label="Ask about a subject"
            >
              We are not going to list subjects we have not confirmed we can
              teach, or a board we have not confirmed we follow. Send us the
              subject and level you need and you will get a straight answer about
              whether we can take it.
            </Ask>

            <div className="mt-10 grid gap-5 sm:grid-cols-2">
              <PlainCard title="Where">
                9 Street B, Upper Mall Scheme, Lahore — minutes from Mall Road and
                a short run from Gulberg. Taught in person; we do not teach online.
              </PlainCard>
              <PlainCard title="When">
                The centre is open Monday to Friday, 2:00–7:00 PM, and closed at
                the weekend.
              </PlainCard>
            </div>
          </div>
        </Shell>
      </Band>

      <Band tone="butter">
        <Shell>
          <SectionHead
            title="In the meantime"
            intro="Homework help and regular classes already run up to O Level, so if what you need is support alongside school rather than a full course, that page is the one to read."
          />
          <div className="mt-9 flex justify-center">
            <Btn href="/programmes/homework-help" variant="navy" size="lg" arrow>
              Homework help and classes
            </Btn>
          </div>
        </Shell>
      </Band>

      <PageFaq
        title="Before you ask"
        items={faqPick(
          'What ages do you teach?',
          'Do you offer online classes?',
          'What are your opening hours?',
          'How much does Aitchison preparation cost?',
        )}
      />

      <CtaBand />
    </main>
  );
}
