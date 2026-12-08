import type { Metadata } from 'next';
import Link from 'next/link';
import { Band, Shell, Btn, btnClass, BtnArrow, CARD_SKINS } from '@/components/site/ui';
import { PageHero, BookAndAsk, SectionHead, Ticks } from '@/components/site/page';
import { CtaBand } from '@/components/site/CtaBand';
import { programmes, waLink, waMessages } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Programmes for Ages 3 to O Level',
  description:
    'School readiness, Aitchison preparation, homework help, O and A Level, English and IELTS, and summer camp on Upper Mall, Lahore.',
  alternates: { canonical: '/programmes' },
};

/* The finder from docs/06 §5, as anchor links rather than a JS filter.
   A filter that hides cards needs confirmed age bands for all six to be
   trustworthy, and M6 is still open — so these jump to the card instead of
   claiming to decide which one fits. The labels only repeat what each
   programme's own chip already says. */
const FINDER = [
  { label: 'Ages 3–5', slug: 'school-readiness' },
  { label: 'K1 to E2', slug: 'aitchison-preparation' },
  { label: 'School age', slug: 'homework-help' },
  { label: 'O and A Level', slug: 'o-a-level' },
  { label: 'Teens and adults', slug: 'english-ielts' },
  { label: 'Summer', slug: 'summer-camp' },
];

export default function ProgrammesPage() {
  return (
    <main>
      <PageHero
        art={1}
        kicker="Ages 3 to O Level"
        title="Programmes"
        intro="From a first day at school to O Level, taught in person on Upper Mall. Pick your child’s stage to jump to it."
        actions={<BookAndAsk />}
      >
        <ul className="mt-10 flex flex-wrap gap-2.5">
          {FINDER.map((f) => (
            <li key={f.slug}>
              <a
                href={`#${f.slug}`}
                className="mx inline-flex items-center rounded-full border-2 border-mx-navy/15 bg-white px-5 py-2.5 text-[15px] font-semibold text-mx-navy transition hover:border-mx-brick hover:text-mx-brick"
              >
                {f.label}
              </a>
            </li>
          ))}
        </ul>
      </PageHero>

      <Band tone="cream">
        <Shell>
          <div className="grid gap-6 lg:grid-cols-2">
            {programmes.map((p, i) => {
              const skin = CARD_SKINS[i % CARD_SKINS.length];
              const soon = 'comingSoon' in p && p.comingSoon;
              return (
                <article
                  key={p.slug}
                  id={p.slug}
                  className={`flex scroll-mt-28 flex-col rounded-[30px] px-7 py-9 sm:px-9 sm:py-11 ${skin.face}`}
                >
                  <span className="mx w-fit rounded-md bg-white px-3.5 py-1.5 text-[12px] font-semibold uppercase tracking-wider text-mx-navy">
                    {p.ageChip}
                  </span>

                  <h2 className={`mx-card-title mt-5 text-[32px] sm:text-[42px] ${skin.title}`}>
                    {p.title}
                  </h2>

                  <p className={`mx mt-4 max-w-[42ch] text-base font-medium leading-relaxed ${skin.body}`}>
                    {p.line}
                  </p>

                  {p.points.length > 0 && (
                    <div className="mt-6">
                      <Ticks items={p.points} tone="white" />
                    </div>
                  )}

                  <div className="mt-8">
                    <Link href={p.href} className={btnClass('white')}>
                      {soon ? 'See what is planned' : `View ${p.title}`}
                      <BtnArrow />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </Shell>
      </Band>

      <Band tone="butter">
        <Shell>
          <SectionHead
            title="Not sure which one fits?"
            intro="Tell us your child’s age and class and we will say which programme to start with — and whether an assessment is the right first step."
          />
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <Btn href={waLink(waMessages.general)} external event="whatsapp_click" size="lg" arrow>
              Message us on WhatsApp
            </Btn>
          </div>
        </Shell>
      </Band>

      {/* This page ends on a butter band, not cream. */}
      <CtaBand above="#FDF0CE" />
    </main>
  );
}
