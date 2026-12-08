import type { Metadata } from 'next';
import { Band, Shell } from '@/components/site/ui';
import {
  PageHero, BookAndAsk, SectionHead, Numbered, Ask, PageFaq, PlainCard, Ticks,
} from '@/components/site/page';
import { Enquiry } from '@/components/site/Enquiry';
import { CtaBand } from '@/components/site/CtaBand';
import { faqPick, site, waMessages } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Admissions and Diagnostic Assessment',
  description:
    'How to join Learning Inn: message us, book a diagnostic assessment, agree a plan, start classes. What the assessment is and how fees work.',
  alternates: { canonical: '/admissions' },
};

/* Step 2 says the assessment is paid, because it is (client Q4). It does not
   say how long it takes or what you are handed afterwards, because neither was
   answered — and those are the two things docs/06 §12.3 wants a whole section
   on. That section is an <Ask>. */
const STEPS = [
  {
    title: 'Message us',
    body: 'Send a WhatsApp with your child’s age and the class they are in. No form to fill in before you have spoken to anyone.',
  },
  {
    title: 'Diagnostic assessment',
    body: 'Your child sits an assessment so we can see where they actually are. It is paid — we will confirm the fee when you book.',
  },
  {
    title: 'A plan',
    body: 'We agree the right programme and level, and what the first few weeks will cover. This is also where you hear the fees.',
  },
  {
    title: 'Start classes',
    body: 'Your child joins, and you get feedback after every mock test rather than at the end of term.',
  },
];

export default function Page() {
  return (
    <main>
      <PageHero
        art={0}
        kicker="Joining Learning Inn"
        title="Admissions"
        intro="Four steps, and it starts with one short message. Nothing is committed to until after the assessment."
        actions={<BookAndAsk secondary={{ href: '#enquiry', label: 'Use the form instead' }} />}
      />

      <Band tone="cream">
        <Shell>
          <SectionHead
            kicker="How it works"
            title="Four steps, in this order"
          />
          <div className="mt-12">
            <Numbered items={STEPS} />
          </div>
        </Shell>
      </Band>

      <Band tone="butter">
        <Shell>
          <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-16">
            <div>
              <SectionHead
                align="left"
                kicker="How fees work"
                title="Not published, and here is why"
                intro="Fees depend on the programme and how many days a week your child comes, so a single number on a web page would be wrong for most families reading it."
              />
              <div className="mt-8">
                <Ticks
                  items={[
                    'You hear the full fee after the assessment, before you commit to anything.',
                    'The assessment itself is paid, and we confirm that fee when you book it.',
                    'No registration pressure — the assessment is not an enrolment.',
                  ]}
                />
              </div>
              <p className="mx mt-7 max-w-[52ch] text-[15px] font-medium leading-relaxed text-mx-ink/60">
                {site.fees.line}
              </p>
            </div>

            <div className="grid gap-4">
              <PlainCard title="What is already settled">
                The centre is open {site.hours.display.toLowerCase()}, and closed at
                the weekend. Everything is taught in person at Upper Mall by Hina.
              </PlainCard>
              <Ask
                title="The assessment itself"
                message={waMessages.assessment}
                label="Ask what it involves"
              >
                How long it takes and what you are given afterwards we would
                rather tell you properly than summarise into a sentence on a page.
                Ask when you book and you will get the detail.
              </Ask>
            </div>
          </div>
        </Shell>
      </Band>

      <section id="enquiry" className="scroll-mt-28 bg-mx-cream pb-16 sm:pb-24">
        <Shell>
          <div className="mx-auto max-w-3xl">
            <Enquiry />
          </div>
        </Shell>
      </section>

      <PageFaq
        title="Admissions questions"
        items={faqPick(
          'How do I book?',
          'Is the assessment free?',
          'How much does Aitchison preparation cost?',
          'Which classes do you prepare for?',
          'What are your opening hours?',
          'Do you offer online classes?',
        )}
      />

      <CtaBand />
    </main>
  );
}
