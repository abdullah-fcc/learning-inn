import type { Metadata } from 'next';
import { Band, Shell, Shout, Btn, Photo } from '@/components/site/ui';
import {
  PageHero, BookAndAsk, SectionHead, ColourCard, Ask, PageFaq, PlainCard, Split, Ticks,
} from '@/components/site/page';
import { CtaBand } from '@/components/site/CtaBand';
import { photos } from '@/lib/photos';
import { faqPick, site, waMessages } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Meet Hina Adeel, Former Aitchison Teacher',
  description:
    'Hina Adeel taught at Aitchison College before founding Learning Inn on Upper Mall, Lahore. 21 years of teaching, and she takes every class herself.',
  alternates: { canonical: '/about' },
};

/**
 * docs/06 §2 wants "2–3 short paragraphs from an interview with Hina" and a
 * credentials block with her years at Aitchison and the subject she taught.
 * Neither exists. What the client did confirm (questions 1 and 7) is that she
 * has 21 years of teaching behind her and that she is the only teacher here.
 *
 * So the page is built from four things that are true and one that is absent:
 *   · 21 years — her TOTAL experience. Not "21 years at Aitchison". How many
 *     of those years were at the College was never given, and the difference
 *     matters enormously on a page like this.
 *   · former Aitchison teacher, founder — S2, S4.
 *   · she teaches every class herself — client Q7.
 *   · how parents describe her — quoted as what the Google reviews say, not
 *     as our own claim about her character.
 *   · her story, and the year she founded it (M16) — missing, so it is an
 *     <Ask> rather than a paragraph we wrote on her behalf.
 *
 * The team section in the brief is gone entirely: there is no team.
 */

const FACTS = [
  {
    title: '21 years',
    chip: 'Teaching',
    body: 'Two decades and more in classrooms before and alongside Learning Inn.',
  },
  {
    title: 'Aitchison College',
    chip: 'Former teacher',
    body: 'She taught at the College before starting the centre, which is why the preparation here is built around what the test actually asks of a young child.',
  },
  {
    title: 'Every class',
    chip: 'Taught by Hina',
    body: 'Not a founder who hands the teaching to someone else. The person you meet at the assessment is the person who teaches your child.',
  },
];

export default function Page() {
  return (
    <main>
      <PageHero
        art={2}
        kicker="Founder and teacher"
        title="Meet Hina Adeel"
        intro="Former Aitchison College teacher. Founder of Learning Inn on Upper Mall. 21 years of teaching, and she still takes every class herself."
        actions={<BookAndAsk secondary={{ href: '/aitchison-preparation', label: 'Aitchison preparation' }} />}
      />

      <Band tone="cream">
        <Shell>
          <SectionHead
            kicker="Experience at a glance"
            title="Three things worth knowing"
          />
          <div className="mt-12 grid gap-5 lg:grid-cols-3">
            {FACTS.map((f, i) => (
              <ColourCard key={f.title} skin={i} title={f.title} chip={f.chip}>
                {f.body}
              </ColourCard>
            ))}
          </div>
          <p className="mx mx-auto mt-8 max-w-[62ch] text-center text-[14px] font-medium leading-relaxed text-mx-ink/55">
            {site.disclaimer}
          </p>
        </Shell>
      </Band>

      {/* Her character, sourced to the people who said it rather than asserted
          by us. These are the three things that recur across the public Google
          reviews — see docs/01 §4. */}
      <Split photo={{ src: photos.teacherReading.src, alt: photos.teacherReading.alt }} flip tone="butter">
        <SectionHead
          align="left"
          kicker="How she teaches"
          title="In parents’ words, not ours"
          intro={`Rated ${site.google.rating} on Google from ${site.google.reviewCount} reviews. Three things come up again and again.`}
        />
        <div className="mt-8">
          <Ticks
            items={[
              'Patient — children are given time to settle before they are given work.',
              'Precise — the practice mirrors the real test, down to the timing.',
              'Encouraging — every child hears what they did well, not only what they missed.',
            ]}
          />
        </div>
        <div className="mt-8">
          <Btn href="/reviews" variant="navy" arrow>
            Read the reviews
          </Btn>
        </div>
      </Split>

      {/* The three words from the logo, set as the reference sets a statement:
          as type, with nothing invented underneath them. docs/06 asks for a
          line explaining each, "written with Hina" — so they stay unexplained
          until she writes them. */}
      <section className="relative overflow-hidden bg-mx-brick py-20 text-center sm:py-28">
        <Shell>
          <p className="mx text-[13px] font-semibold uppercase tracking-[0.2em] text-mx-sun">
            What the centre runs on
          </p>
          <Shout color="cream" className="mx-auto mt-6 max-w-[14ch] !leading-[0.9]">
            Faith · Hard work · Success
          </Shout>
        </Shell>
      </section>

      <Band tone="cream">
        <Shell>
          <div className="mx-auto max-w-3xl">
            <Ask
              title="Her story, in her own words"
              label="Ask Hina anything"
            >
              Why she left the College to start a centre, and what she wants for
              a child who walks in nervous — that belongs in her words, not ours,
              so this part of the page is still blank. Ask her directly in the
              meantime; she answers the WhatsApp herself.
            </Ask>
          </div>
        </Shell>
      </Band>

      <Band tone="butter">
        <Shell>
          <SectionHead
            kicker="The centre"
            title="Upper Mall, minutes from the College"
            intro="One room, one teacher, in person. There is no second branch and nothing is taught online."
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            <Photo
              src={photos.classroomDesks.src}
              alt={photos.classroomDesks.alt}
              className="aspect-[4/5] rounded-[26px] border-[4px] border-mx-navy"
              sizes="(max-width: 640px) 100vw, 25vw"
            />
            <Photo
              src={photos.childrenBooks.src}
              alt={photos.childrenBooks.alt}
              className="aspect-[4/5] rounded-[26px] border-[4px] border-mx-navy"
              sizes="(max-width: 640px) 100vw, 25vw"
            />
            <Photo
              src={photos.earlyYears.src}
              alt={photos.earlyYears.alt}
              className="aspect-[4/5] rounded-[26px] border-[4px] border-mx-navy"
              sizes="(max-width: 640px) 100vw, 25vw"
            />
            <div className="flex flex-col justify-between rounded-[26px] bg-mx-navy px-6 py-7 text-mx-cream">
              <p className="mx text-[15px] font-medium leading-relaxed">
                {site.address.street}
                <br />
                {site.address.locality} {site.address.postalCode}
              </p>
              <p className="mx mt-4 text-[14px] font-medium text-mx-cream/70">
                {site.hours.display}
              </p>
              <div className="mt-6">
                <Btn href="/contact" variant="cream" arrow>
                  Visit us
                </Btn>
              </div>
            </div>
          </div>
          <p className="mx mt-6 text-center text-[13px] font-medium text-mx-ink/45">
            Photographs are stand-ins until the centre is photographed with parents’ consent.
          </p>
        </Shell>
      </Band>

      <PageFaq
        title="About Learning Inn"
        items={faqPick(
          'Who teaches the Aitchison classes?',
          'Are you linked to Aitchison College?',
          'What ages do you teach?',
          'Where are you?',
          "How do you use children's photos?",
        )}
      />

      <CtaBand />
    </main>
  );
}
