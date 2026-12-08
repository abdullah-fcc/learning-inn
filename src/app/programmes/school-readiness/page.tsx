import type { Metadata } from 'next';
import { Band, Shell } from '@/components/site/ui';
import {
  PageHero, BookAndAsk, SectionHead, ColourCard, Ask, PageFaq, Split, Ticks,
} from '@/components/site/page';
import { CtaBand } from '@/components/site/CtaBand';
import { photos } from '@/lib/photos';
import { faqPick, waMessages } from '@/lib/site';

export const metadata: Metadata = {
  title: 'School Readiness Program in Lahore',
  description:
    'Stories, phonics, numbers, creativity and worksheets to help young children start school with confidence. Upper Mall, Lahore.',
  alternates: { canonical: '/programmes/school-readiness' },
};

/* Every card below comes from the programme's own posts (S2, 22 Aug and
   17 Sep 2026) and programmes.json. The "day at Learning Inn" timeline that
   docs/06 §6 asks for is NOT here: the daily routine was never supplied, and a
   made-up timetable is the one thing a parent of a three-year-old would check
   against reality on day one. It is an <Ask> instead. */
const LEARNS = [
  { title: 'Stories and reading', body: 'Picture books read together, then read back — the start of reading for meaning rather than sounding out.' },
  { title: 'Phonics', body: 'Letter sounds and blending, practised until a child can hear a word and have a go at writing it.' },
  { title: 'Numbers', body: 'Counting, quantity and the first number facts, with objects to hold before anything goes on paper.' },
  { title: 'Creativity and art', body: 'Drawing, colour and making, where a child gets to decide what the answer looks like.' },
  { title: 'Early writing', body: 'Worksheets and letter formation, in short stretches that end before a young hand tires.' },
  { title: 'Focus and fine motor skills', body: 'Hand-eye coordination, colour recognition, following directions and patience — the habits school asks for on day one.' },
];

export default function Page() {
  return (
    <main>
      <PageHero
        art={0}
        kicker="Ages 3–5"
        title="School Readiness Program"
        intro="A confident start to school. Stories, phonics, numbers and creativity for young learners, in person on Upper Mall."
        actions={<BookAndAsk message={waMessages.schoolReadiness} secondary={{ href: '/programmes', label: 'All programmes' }} />}
      />

      <Band tone="cream">
        <Shell>
          <SectionHead
            kicker="What your child learns"
            title="Six things, in no rush"
            intro="Young children do not learn in subjects. These run alongside each other, every session, in whatever order the group is ready for."
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {LEARNS.map((l, i) => (
              <ColourCard key={l.title} skin={i} title={l.title}>
                {l.body}
              </ColourCard>
            ))}
          </div>
        </Shell>
      </Band>

      <Split photo={{ src: photos.earlyYears.src, alt: photos.earlyYears.alt }} flip tone="butter">
        <SectionHead
          align="left"
          kicker="Study and play"
          title="Side by side"
          intro="Learning here is not only worksheets. Children read, create and play, and it is the playing that makes the sitting still possible."
        />
        <div className="mt-8">
          <Ticks
            items={[
              'Small enough that a quiet child still gets heard',
              'Taught in person at the centre, never online',
              'The same teacher every session — Hina takes the classes herself',
            ]}
          />
        </div>
      </Split>

      <Band tone="cream">
        <Shell>
          <div className="mx-auto max-w-3xl">
            <Ask
              title="Days, times and group size"
              message={waMessages.schoolReadiness}
              label="Ask about the next group"
            >
              The centre is open Monday to Friday, 2:00–7:00 PM. Which of those
              hours the School Readiness group runs, and how many children are in
              it, we would rather tell you straight than guess at on a web page.
            </Ask>
          </div>
        </Shell>
      </Band>

      <Split photo={{ src: photos.childrenBooks.src, alt: photos.childrenBooks.alt }} tone="butter">
        <SectionHead
          align="left"
          kicker="What comes next"
          title="Then Aitchison preparation"
          intro="Many families carry straight on into entrance test preparation. Phonics and early numbers are what that course is built on top of, so nothing has to be unlearned."
        />
        <div className="mt-8">
          <BookAndAsk
            message={waMessages.schoolReadiness}
            secondary={{ href: '/aitchison-preparation', label: 'Aitchison preparation' }}
          />
        </div>
      </Split>

      <PageFaq
        title="School Readiness questions"
        items={faqPick(
          'What ages do you teach?',
          'What are the class timings?',
          'Do you offer online classes?',
          "How do you use children's photos?",
          'Where are you?',
        )}
      />

      <CtaBand />
    </main>
  );
}
