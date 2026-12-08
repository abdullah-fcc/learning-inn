import type { Metadata } from 'next';
import { Band, Shell } from '@/components/site/ui';
import {
  PageHero, BookAndAsk, SectionHead, ColourCard, Ask, PageFaq, Split, Ticks,
} from '@/components/site/page';
import { CtaBand } from '@/components/site/CtaBand';
import { photos } from '@/lib/photos';
import { faqPick, waMessages } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Homework Help and Tuition, Upper Mall Lahore',
  description:
    'Guided homework support and regular classes from preschool to O Level, close to Mall Road and Gulberg.',
  alternates: { canonical: '/programmes/homework-help' },
};

/* Three cards, each one a line from programmes.json turned into a paragraph.
   Nothing here adds a fact: "daily homework supervision", "regular classes
   alongside school" and "preschool to O Level" are the programme's own three
   points. How a session is structured minute by minute was never supplied, so
   that section of docs/06 §7 is an <Ask>. */
const WHO = [
  {
    title: 'Primary',
    chip: 'School age',
    body: 'Homework finished properly rather than quickly, with the bit that was not understood in class gone over again.',
  },
  {
    title: 'Middle school',
    chip: 'Years of real work',
    body: 'Regular classes alongside school, so a weak topic is caught in the term it is taught and not in the week before an exam.',
  },
  {
    title: 'O Level',
    chip: 'Up to O Level',
    body: 'Support through the syllabus and past papers. Tell us the subject and we will say whether we can take it on.',
  },
];

export default function Page() {
  return (
    <main>
      <PageHero
        art={2}
        kicker="Preschool to O Level"
        title="Homework help and regular classes"
        intro="Guided support, better understanding and confident learning — year round, not only before exams."
        actions={<BookAndAsk message={waMessages.homework} secondary={{ href: '/programmes', label: 'All programmes' }} />}
      />

      <Band tone="cream">
        <Shell>
          <SectionHead
            kicker="Who it is for"
            title="Any class, one centre"
            intro="The same room, the same teacher, from a child who cannot yet read a question to one sitting O Level papers."
          />
          <div className="mt-12 grid gap-5 lg:grid-cols-3">
            {WHO.map((w, i) => (
              <ColourCard key={w.title} skin={i} title={w.title} chip={w.chip}>
                {w.body}
              </ColourCard>
            ))}
          </div>
        </Shell>
      </Band>

      <Split photo={{ src: photos.teacherClassroom.src, alt: photos.teacherClassroom.alt }} flip tone="butter">
        <SectionHead
          align="left"
          kicker="How it works"
          title="Supervised, not just supervised over"
          intro="Homework gets done here, with someone to ask. What comes up while doing it is what the next bit of teaching is about."
        />
        <div className="mt-8">
          <Ticks
            items={[
              'Daily homework supervision',
              'Regular classes alongside school',
              'In person at the centre — we do not teach online or at your home',
              'Hina takes the classes herself',
            ]}
          />
        </div>
      </Split>

      <Band tone="cream">
        <Shell>
          <div className="mx-auto max-w-3xl">
            <Ask
              title="Days, times and group size"
              message={waMessages.homework}
              label="Ask about a place"
            >
              The centre is open Monday to Friday, 2:00–7:00 PM. Which hours suit
              your child’s class, and how many are in a group, depends on the term —
              so we will tell you rather than print a timetable that moves.
            </Ask>
          </div>
        </Shell>
      </Band>

      <PageFaq
        title="Homework help questions"
        items={faqPick(
          'What are the class timings?',
          'Do you offer online classes?',
          'How do you report progress?',
          'What ages do you teach?',
          'How much does Aitchison preparation cost?',
        )}
      />

      <CtaBand />
    </main>
  );
}
