import type { Metadata } from 'next';
import { Band, Shell, Btn } from '@/components/site/ui';
import {
  PageHero, BookAndAsk, SectionHead, Numbered, Ask, PageFaq, PlainCard, Prose, Ticks,
} from '@/components/site/page';
import { CtaBand } from '@/components/site/CtaBand';
import { faqPick, site, waMessages } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Aitchison Admission Test: A Guide for Parents',
  description:
    'What entrance test preparation covers, how mock tests work, and what helps at home — from the centre on Upper Mall, minutes from Aitchison College.',
  alternates: { canonical: '/aitchison-preparation/admission-guide' },
};

/**
 * The honest version of docs/06 §4.
 *
 * That brief asks for 1,500 words bylined by Hina, with an entry-points table
 * and every official fact linked to aitchison.edu.pk — after a 60-minute
 * interview with her. The interview has not happened. So this page:
 *
 *   · carries NO byline. A byline on copy she has not written or approved
 *     attributes opinions to a real, named teacher.
 *   · states NO official Aitchison fact — no ages, no dates, no paper format,
 *     no interview procedure. It links to the College for every one of those,
 *     which is also the correct thing to do for a centre that is not
 *     affiliated with it.
 *   · describes what Learning Inn's own course does, which is ours to describe.
 *   · frames the home-support section as general habits, not as inside
 *     knowledge of the test.
 *
 * It will not rank for "Aitchison admission test" in this state, and it is not
 * meant to yet. Replace the middle three sections with Hina's own words after
 * the interview and it becomes the page the brief describes.
 */

const STAGES = [
  {
    title: 'Where they are',
    body: 'A diagnostic assessment first, so the course starts from what your child can actually do rather than from the top of a syllabus.',
  },
  {
    title: 'Foundations',
    body: 'English, Urdu and Maths built up step by step, with reasoning practised alongside rather than bolted on at the end.',
  },
  {
    title: 'Mocks',
    body: 'Timed papers under real conditions. Each one tells us what to go back over, and tells you what your child is walking in with.',
  },
  {
    title: 'The last stretch',
    body: 'Time management and nerves — the two things that cost marks a child has already earned.',
  },
];

export default function Page() {
  return (
    <main>
      <PageHero
        art={0}
        kicker="A guide for parents"
        title="Preparing for the Aitchison admission test"
        intro="What preparation involves, how mock tests work, and what helps at home. For the official entry points, ages and dates, we link you to the College itself."
        actions={<BookAndAsk message={waMessages.aitchison} secondary={{ href: '/aitchison-preparation', label: 'The programme' }} />}
      />

      {/* Summary box — docs/06 §4.1. Four bullets, each one answerable. */}
      <Band tone="cream">
        <Shell>
          <div className="mx-auto max-w-3xl rounded-[30px] border-[3px] border-mx-navy bg-white px-7 py-9 sm:px-10 sm:py-11">
            <h2 className="mx-card-title text-[26px] text-mx-navy sm:text-[32px]">
              The short version
            </h2>
            <div className="mt-6">
              <Ticks
                items={[
                  'We prepare children for the entry classes from K1 to E2.',
                  'The course covers English, Urdu, Maths, reasoning and test strategy.',
                  'Children sit regular mock tests under real conditions, and you get feedback after every one.',
                  'Start with a diagnostic assessment — it tells you where your child stands before you commit.',
                ]}
              />
            </div>
          </div>
        </Shell>
      </Band>

      {/* The official facts belong to the College. Say so, loudly. */}
      <Band tone="butter">
        <Shell>
          <div className="mx-auto max-w-3xl">
            <SectionHead
              kicker="First, the official part"
              title="Entry points, ages and dates come from Aitchison"
              intro="Admission criteria change, and they are the College’s to publish. We do not restate them here, because a stale age or a wrong closing date on this page could cost you an application."
            />
            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              <PlainCard title="Check it at the source">
                Entry classes, ages, test dates and the application process are on{' '}
                <a href="https://aitchison.edu.pk" target="_blank" rel="noopener">
                  aitchison.edu.pk
                </a>. Read it before anything you see on a preparation centre’s site.
              </PlainCard>
              <PlainCard title="And to be clear">
                {site.disclaimer} Hina taught there in the past. Nothing on this
                page is issued or endorsed by the College.
              </PlainCard>
            </div>
          </div>
        </Shell>
      </Band>

      <Band tone="cream">
        <Shell>
          <SectionHead
            kicker="How a prep year runs here"
            title="Four stages, in this order"
            intro="Not a month-by-month calendar — that depends on when your child starts and which class they are sitting for. The order, though, does not change."
          />
          <div className="mt-12">
            <Numbered items={STAGES} />
          </div>
        </Shell>
      </Band>

      {/* Generic, unattributed, and framed as such. No "Hina says". */}
      <Band tone="butter">
        <Shell>
          <Prose>
            <h2>What helps at home</h2>
            <p>
              None of this is specific to one school’s paper, and none of it
              needs buying. It is the ordinary groundwork that makes any
              preparation course go further, and it is what we would suggest to a
              parent whether or not their child studies with us.
            </p>
            <ul>
              <li>
                <strong>Read together, past the point they can read alone.</strong>{' '}
                Comprehension is the hardest thing to cram and the easiest thing
                to build slowly. Ask what a character wanted, not just what
                happened.
              </li>
              <li>
                <strong>Let them talk through an answer before writing it.</strong>{' '}
                A child who can say it can usually write it. A child who cannot
                say it has a thinking problem, not a writing problem.
              </li>
              <li>
                <strong>Keep Urdu reading going.</strong> It is the subject most
                likely to be quietly dropped at home, and the one that shows the
                effect of being dropped fastest.
              </li>
              <li>
                <strong>Count and measure out loud in real life.</strong> Change,
                distances, quantities while cooking. It builds the number sense
                that problem solving leans on.
              </li>
              <li>
                <strong>Practise sitting still with a pencil for a set time.</strong>{' '}
                Ten quiet minutes, then fifteen. For a young child, the stamina is
                a bigger hurdle on the day than the questions are.
              </li>
              <li>
                <strong>Do not coach them on what to say in an interview.</strong>{' '}
                A rehearsed child sounds rehearsed. Talk to them about their own
                interests instead, so they have something real to say.
              </li>
              <li>
                <strong>Keep your own worry off the table.</strong> Children read
                a parent’s face long before they read a question paper.
              </li>
            </ul>
          </Prose>
        </Shell>
      </Band>

      <Band tone="cream">
        <Shell>
          <div className="mx-auto max-w-3xl">
            <Ask
              title="The full guide is being written"
              message={waMessages.aitchison}
              label="Ask Hina directly"
            >
              The detailed version of this page — the test format, the interview,
              and the mistakes Hina sees most often — is being written with her,
              so that every line is hers rather than ours. Until then, ask her the
              question directly and you will get the real answer.
            </Ask>
          </div>
        </Shell>
      </Band>

      <PageFaq
        title="Questions about preparation"
        items={faqPick(
          'Which classes do you prepare for?',
          'What does the preparation cover?',
          'Are you linked to Aitchison College?',
          'Who teaches the Aitchison classes?',
          'How do you report progress?',
        )}
        intro={
          <>
            Answers about our course. For the College’s own admission rules, see{' '}
            <a
              href="https://aitchison.edu.pk"
              target="_blank"
              rel="noopener"
              className="font-semibold text-mx-brick underline underline-offset-2"
            >
              aitchison.edu.pk
            </a>.
          </>
        }
      />

      <CtaBand />
    </main>
  );
}
