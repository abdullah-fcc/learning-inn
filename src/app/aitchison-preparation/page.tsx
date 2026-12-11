import type { Metadata } from 'next';
import Link from 'next/link';
import { Band, Shell, Btn, btnClass, BtnArrow, CARD_SKINS } from '@/components/site/ui';
import {
  BigHero, BookAndAsk, SectionHead, ColourCard, PageFaq, PlainCard,
  Numbered, TaughtBy,
} from '@/components/site/page';
import { CtaBand } from '@/components/site/CtaBand';
import { IconStar } from '@/components/icons';
import { CloudDrift } from '@/components/site/CloudDrift';
import { faqPick, reviews, site, waLink, waMessages } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Aitchison Entry Test Preparation in Lahore',
  description:
    'English, Urdu, Maths and IQ preparation for the Aitchison entrance test, with mock tests and feedback. 2027 and 2028 batches on Upper Mall.',
  alternates: { canonical: '/aitchison-preparation' },
};

/* The five areas are the programme poster's own breakdown (30 May 2026) and are
   already the approved answer to "What does the preparation cover?" in
   faq.json. They are the only part of this page that lists specifics, because
   they are the only part that was ever supplied in specifics.

   Two sections docs/06 §3 plans are missing on purpose:
   · the entry-class/age table — the classes are confirmed (K1 to E2, client
     Q2) but not the age for each, and an age table is the thing a parent would
     act on. Ages would also have to be checked against aitchison.edu.pk.
   · "The year at a glance" — the prep-year stages and months were never
     confirmed by Hina. A timeline is a promise about sequencing. */
/* Alternating sticker angles for the cards below. */
const TILTS = ['rotate-[-2deg]', 'rotate-[1.5deg]', 'rotate-[-1deg]', 'rotate-[2deg]', 'rotate-[-1.6deg]'];

const AREAS = [
  {
    title: 'English',
    chip: 'Area 01',
    body: 'Reading, writing, comprehension, creative writing, grammar and vocabulary.',
  },
  {
    title: 'Urdu',
    chip: 'Area 02',
    body: 'Reading, writing, comprehension and creative writing.',
  },
  {
    title: 'Maths',
    chip: 'Area 03',
    body: 'Concept building and problem solving, rather than drilling a method.',
  },
  {
    title: 'IQ and reasoning',
    chip: 'Area 04',
    body: 'Logical reasoning and analytical skills — the part of the paper families most often have not practised.',
  },
  {
    title: 'Test strategy',
    chip: 'Area 05',
    body: 'Mock tests, worksheets, assessments and time management, so the paper itself holds no surprises.',
  },
];

export default function Page() {
  /* Reviews that talk about the test or the mocks, which is what a parent on
     this page is weighing up. Falls back to the first two if the topics ever
     change in the data. */
  const relevant = reviews.live.filter((r) => r.topic === 'aitchison' || r.topic === 'teaching').slice(0, 2);

  return (
    <main>
      {/* The centred hero from the mock: sun badge between two sparks, the
          headline as big as it goes, and a scalloped cloud edge handing over
          to the white band below. `fill` is that band's colour. */}
      <BigHero
        title="Aitchison entrance test preparation"
        intro="A structured course for children sitting the Aitchison College entrance test, covering English, Urdu, Maths and reasoning, with regular mock tests."
        fill="#FFFFFF"
        mascot
        actions={
          <BookAndAsk
            message={waMessages.aitchison}
            secondary={{ href: '/aitchison-preparation/admission-guide', label: 'Read the parents’ guide' }}
          />
        }
      />

      {/* Entry classes: what IS confirmed, stated plainly, with the age
          question handed to WhatsApp rather than guessed at. White, because
          the cloud edge above is white and has to be the same colour as the
          band it hands over to. */}
      <Band tone="white">
        <Shell>
          <div className="grid items-start gap-10 lg:grid-cols-[1fr_1fr] lg:gap-16">
            <SectionHead
              align="left"
              kicker="Who it is for"
              title="K1 to E2"
              intro="Preparation runs for the entry classes from K1 through to E2. Which one your child sits depends on their age and the class they are in now."
            />
            {/* Both cards used to be about us rather than about the reader —
                one restated the sentence above it, and the other explained our
                own editorial policy ("we will not restate official rules we
                have not verified"), which answers a question no parent asked.
                Each one is now a thing to do: ask us, or check the College. */}
            <div className="grid gap-4">
              <PlainCard title="Not sure which one?">
                Send us your child’s age and current class and we will tell you
                which entry class they would be applying for.
                <span className="mt-5 block">
                  <Btn href={waLink(waMessages.aitchison)} external event="whatsapp_click" arrow>
                    Ask on WhatsApp
                  </Btn>
                </span>
              </PlainCard>
              <PlainCard title="Dates and criteria">
                Entry points, ages and admission dates are set by Aitchison
                College and they change from year to year. Check the current
                ones on{' '}
                <a href="https://aitchison.edu.pk" target="_blank" rel="noopener">
                  aitchison.edu.pk
                </a>{' '}
                before you plan around them.
              </PlainCard>
            </div>
          </div>
        </Shell>
      </Band>

      {/* `Band` is already `relative overflow-hidden`, so the edge can be an
          absolutely positioned last child. The extra bottom padding is what
          stops the bumps rising into the last row of cards — the band's own
          pb-28 is shorter than the cloud is tall. */}
      <Band tone="butter" className="pb-[170px] sm:pb-[230px] lg:pb-[280px]">
        <Shell>
          <SectionHead
            kicker="What we cover"
            title="Five areas, built step by step"
            intro="Not five subjects taught in sequence — all five run through the course, with whichever one a child is weakest in getting the most time."
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {AREAS.map((a, i) => (
              <ColourCard
                key={a.title}
                skin={i}
                title={a.title}
                chip={a.chip}
                /* Pinned-up rather than laid out: each card sits at a small
                   angle and straightens when you point at it. The tilts
                   alternate so no two neighbours lean the same way, and they
                   are small — past about 3 degrees the grid stops reading as
                   a grid and the gaps between cards go visibly uneven.
                   `motion-reduce` drops it, because a card that rotates under
                   the pointer is exactly the kind of movement that setting is
                   for. */
                className={`transition-transform duration-300 hover:-translate-y-1 hover:rotate-0 motion-reduce:transform-none ${
                  TILTS[i % TILTS.length]
                }`}
              >
                {a.body}
              </ColourCard>
            ))}
            <div className="flex flex-col justify-center rounded-[26px] border-[3px] border-mx-navy bg-white px-7 py-8 transition-transform duration-300 hover:-translate-y-1 hover:rotate-0 motion-reduce:transform-none rotate-[1.6deg]">
              <h3 className="mx-card-title text-[24px] text-mx-navy sm:text-[28px]">
                Where does my child stand?
              </h3>
              <p className="mx mt-3 text-[15px] font-medium leading-relaxed text-mx-ink/70">
                That is what the diagnostic assessment answers, before you commit
                to anything.
              </p>
              <div className="mt-6">
                <Btn href={waLink(waMessages.aitchison)} external event="whatsapp_click" arrow>
                  Book an assessment
                </Btn>
              </div>
            </div>
          </div>
        </Shell>

        {/* Cream, because the Split below is cream. */}
        <CloudDrift fill="#FFF8E8" />
      </Band>

      {/* docs/08 T1 asks for "the year at a glance" here and docs/04 §5 says
          competitors win on "process as numbered steps". The old version was
          a stock photo beside a tick list, which told a parent what we own
          rather than what happens to their child and in what order.

          No months on it. The stages are fixed; when each one falls depends
          on the batch, and that was never confirmed. */}
      <Band tone="cream">
        <Shell>
          <SectionHead
            kicker="How a term runs"
            title="Four stages, in this order"
            intro="Not a calendar — when each stage falls depends on when your child starts. The order does not change."
          />
          <div className="mt-12">
            <Numbered
              items={[
                {
                  title: 'Where they are',
                  body: 'A diagnostic assessment first, so the course starts from what your child can actually do rather than from the top of a syllabus.',
                },
                {
                  title: 'Foundations',
                  body: 'The five areas, built step by step, with whichever one your child is weakest in getting the most time.',
                },
                {
                  title: 'Mock tests',
                  body: 'Timed papers under real conditions — silent, on paper. After every one you hear what went well and what to work on next.',
                },
                {
                  title: 'The last stretch',
                  body: 'Time management and nerves: the two things that cost marks a child has already earned.',
                },
              ]}
            />
          </div>
        </Shell>
      </Band>

      {/* The teacher, as T1's "compact card" rather than the photo row it was.
          The photograph there was a stock stand-in sitting beside copy about
          Hina, so a stranger read as her. */}
      <Band tone="butter">
        <Shell>
          <TaughtBy
            facts={[
              '21 years of teaching',
              'Former Aitchison College teacher',
              'Takes every class herself',
            ]}
          >
            <Link href="/about" className={btnClass('cream', 'lg')}>
              Read Hina’s story
              <BtnArrow />
            </Link>
          </TaughtBy>
          <p className="mx mt-6 max-w-[66ch] text-[14px] font-medium leading-relaxed text-mx-ink/50">
            {site.disclaimer}
          </p>
        </Shell>
      </Band>

      {relevant.length > 0 && (
        <Band tone="butter">
          <Shell>
            <SectionHead
              kicker={`Rated ${site.google.rating} on Google`}
              title="What parents say about the mocks"
            />
            <div className="mx-auto mt-12 grid max-w-4xl gap-5 sm:grid-cols-2">
              {relevant.map((r, i) => (
                <figure
                  key={r.id}
                  className="flex flex-col rounded-[26px] border-2 border-mx-navy/12 bg-white p-7 shadow-[0_8px_26px_rgba(27,35,80,.06)]"
                >
                  <span className="flex gap-0.5 text-mx-brick" aria-label={`${r.rating} out of 5 stars`}>
                    {Array.from({ length: r.rating }).map((_, s) => <IconStar key={s} size={15} />)}
                  </span>
                  <blockquote className="mx mt-4 flex-1 text-[15px] font-medium leading-relaxed text-mx-ink/80">
                    {r.quote}
                  </blockquote>
                  <figcaption className="mt-6 flex items-center gap-3">
                    <span className={`mx-display grid h-10 w-10 shrink-0 place-items-center rounded-full text-[15px] ${CARD_SKINS[i % CARD_SKINS.length].face} ${CARD_SKINS[i % CARD_SKINS.length].title}`}>
                      {r.name.charAt(0)}
                    </span>
                    <span className="mx min-w-0">
                      <span className="block text-[14px] font-semibold leading-tight text-mx-navy">{r.name}</span>
                      <span className="block text-[12px] font-medium text-mx-ink/55">{r.when}</span>
                    </span>
                  </figcaption>
                </figure>
              ))}
            </div>
            <div className="mt-10 text-center">
              <Btn href="/reviews" variant="outline" size="lg" arrow>
                All reviews and results
              </Btn>
            </div>
          </Shell>
        </Band>
      )}

      <PageFaq
        title="Aitchison preparation questions"
        items={faqPick(
          'Which classes do you prepare for?',
          'What does the preparation cover?',
          'Who teaches the Aitchison classes?',
          'Are you linked to Aitchison College?',
          'Is the assessment free?',
          'How much does Aitchison preparation cost?',
        )}
      />

      <CtaBand />
    </main>
  );
}
