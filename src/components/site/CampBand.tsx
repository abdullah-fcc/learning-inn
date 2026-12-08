import { Shell, Btn } from './ui';
import { Cloud } from './art';

/**
 * Summer camp. Type, a chip, a line of facts and the button — nothing else.
 *
 * The photo went because it was generic stock of a classroom that is not
 * ours, and at half the band it was the loudest thing in a section meant to
 * read as a quiet, bright break between two long ones. The props went for
 * the same reason they went from the FAQ: a pencil and a book with nothing
 * to sit against are clip art.
 *
 * What is left is the kiddy part on purpose — the round display face, the
 * green, the sun-yellow chip — on a single centred column with room around
 * it. Two clouds sit far out at the edges, well clear of the text column, so
 * the band is not a plain rectangle.
 */
export function CampBand() {
  return (
    <section className="relative overflow-hidden bg-mx-grass py-20 text-white sm:py-28">
      {/* Hidden on a phone: the text column is the full width there, so a
          cloud has nowhere to sit except behind the words — which is the
          noise this section is meant to be free of. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden overflow-hidden opacity-30 sm:block">
        <Cloud fill="#FFFFFF" className="absolute -left-10 top-[14%] w-[240px]" />
        <Cloud fill="#FFFFFF" className="absolute -right-10 bottom-[12%] w-[210px]" />
      </div>

      <Shell className="relative">
        <div className="mx-auto max-w-[640px] text-center">
          <p className="mx text-[12px] font-semibold uppercase tracking-[0.2em] text-mx-cream/75 sm:text-[13px]">
            Engage · Explore · Evolve
          </p>

          <h2
            className="mx-display mt-5 text-mx-cream"
            style={{ fontSize: 'clamp(50px, 8.5vw, 104px)', lineHeight: 0.82 }}
          >
            Summer camp
          </h2>

          <p className="mx mt-7 inline-flex rounded-full bg-mx-sun px-4 py-1.5 text-[12px] font-semibold uppercase tracking-wider text-mx-navy sm:text-[13px]">
            Ages 3–14
          </p>

          <p className="mx mx-auto mt-7 max-w-[44ch] text-[16px] font-medium leading-relaxed text-white/90 sm:text-[17px]">
            A summer of learning and play. 2026 ran from 1 June, Mon–Fri
            2–5 PM, at PKR 10,000 per week. Message us for 2027 dates.
          </p>

          <div className="mt-9">
            <Btn href="/programmes/summer-camp" variant="cream" size="lg" arrow>
              Explore the camp
            </Btn>
          </div>
        </div>
      </Shell>
    </section>
  );
}
