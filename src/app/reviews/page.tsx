import type { Metadata } from 'next';
import { Band, Shell, Btn, CARD_SKINS } from '@/components/site/ui';
import { PageHero, BookAndAsk, SectionHead, Ask, PlainCard } from '@/components/site/page';
import { CtaBand } from '@/components/site/CtaBand';
import { IconStar } from '@/components/icons';
import { reviews, site, waMessages } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Parent Reviews and Results',
  description:
    'Rated 4.9 on Google from 39 parent reviews. Read what families say about Aitchison preparation and classes at Learning Inn.',
  alternates: { canonical: '/reviews' },
};

/**
 * docs/06 §11 plans a "results by year" block above the reviews. It is not
 * here, and it must not be invented: the client's answer to question 3 was that
 * the numbers can be found on Instagram, which is not a figure. Nothing about
 * how many children were prepared or admitted appears anywhere on this site
 * until Hina supplies the counts. An <Ask> stands in its place, because a
 * parent who came to this page for exactly that number deserves to be told
 * where to get it rather than shown a blank.
 *
 * The quotes below are the five public Google reviews the client cleared for
 * publication (question 14). They are still SUMMARIES we wrote, not the
 * parents' exact wording — reviews.json records this, and it has to be fixed
 * before launch.
 */
export default function Page() {
  const shown = reviews.live;

  return (
    <main>
      <PageHero
        art={1}
        kicker={`★ ${site.google.rating} · ${site.google.reviewCount} Google reviews`}
        title="What parents say"
        intro="The praise that comes up most is for mock tests that feel like the real exam, and teaching that is kind as well as precise."
        actions={
          <BookAndAsk secondary={{ href: '/aitchison-preparation', label: 'Aitchison preparation' }} />
        }
      />

      <Band tone="cream">
        <Shell>
          <div className="grid gap-5 sm:grid-cols-3">
            <div className="rounded-[26px] bg-mx-navy px-7 py-8 text-center text-mx-cream">
              <p className="mx-display text-[52px] leading-none text-mx-sun">{site.google.rating}</p>
              <p className="mx mt-3 text-[14px] font-semibold uppercase tracking-wider">
                Average on Google
              </p>
            </div>
            <div className="rounded-[26px] bg-mx-teal px-7 py-8 text-center text-white">
              <p className="mx-display text-[52px] leading-none text-mx-sun">{site.google.reviewCount}</p>
              <p className="mx mt-3 text-[14px] font-semibold uppercase tracking-wider">
                Parent reviews
              </p>
            </div>
            <div className="rounded-[26px] bg-mx-brick px-7 py-8 text-center text-white">
              <p className="mx-display text-[52px] leading-none text-mx-sun">21</p>
              <p className="mx mt-3 text-[14px] font-semibold uppercase tracking-wider">
                Years of teaching
              </p>
            </div>
          </div>
        </Shell>
      </Band>

      {shown.length > 0 && (
        <Band tone="butter">
          <Shell>
            <SectionHead kicker="In their words" title="Five of the thirty-nine" />
            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {shown.map((r, i) => (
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
                    <span
                      className={`mx-display grid h-10 w-10 shrink-0 place-items-center rounded-full text-[15px] ${CARD_SKINS[i % CARD_SKINS.length].face} ${CARD_SKINS[i % CARD_SKINS.length].title}`}
                    >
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

            <div className="mt-12 text-center">
              <Btn href={site.google.profileUrl} external variant="outline" size="lg">
                Read all {site.google.reviewCount} reviews on Google
              </Btn>
            </div>
          </Shell>
        </Band>
      )}

      <Band tone="cream">
        <Shell>
          <div className="mx-auto max-w-3xl">
            <Ask
              title="Results by year"
              message={waMessages.aitchison}
              label="Ask about results"
            >
              We are not going to publish a pass rate we cannot evidence. Ask Hina
              how many children she prepared and how many were admitted, and she
              will tell you — past results are also posted on{' '}
              <span className="whitespace-nowrap">Instagram</span> as they happen.
            </Ask>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <PlainCard title="Why no percentage">
                A preparation centre cannot take credit for an admission decision
                it does not make. Anything we published would be a number about
                children, not about teaching.
              </PlainCard>
              <PlainCard title="What we can show you">
                Your own child’s mock test results, after every mock, with what
                went well and what to work on next.
              </PlainCard>
            </div>
          </div>
        </Shell>
      </Band>

      <CtaBand />
    </main>
  );
}
