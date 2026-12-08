import { Band, Shell, Shout, Btn } from './ui';
import { IconStar } from '../icons';
import { reviews, site } from '@/lib/site';

/* The only colour on a card. Cycled so a run of them reads as a set. */
const BADGES = [
  'bg-mx-brick text-white',
  'bg-mx-teal text-white',
  'bg-mx-lav text-white',
  'bg-mx-grass text-white',
  'bg-mx-sun text-mx-navy',
];

/**
 * Parent reviews, on a loop.
 *
 * The cards were saturated blocks with a 4px navy border — a lot of weight
 * for a quote, and five of them in a staggered grid made the section the
 * loudest thing on the page. These are white, lightly outlined and softly
 * shadowed, and the only colour left is the initial badge and the stars.
 * Kiddy comes from the round corners and those badges rather than from
 * filling every card with a flat colour.
 *
 * The track holds the list twice and slides exactly half its own width, so
 * the second copy arrives where the first began and the loop never shows a
 * seam. The copy is hidden from screen readers, which would otherwise read
 * every quote twice.
 */
export function Community() {
  const shown = reviews.live;

  return (
    <Band tone="cream" id="reviews">
      <Shell>
        <div className="mx-auto max-w-2xl text-center">
          <Shout>Parents say it best</Shout>
          <p className="mx mx-auto mt-5 max-w-lg text-base font-medium leading-relaxed text-mx-ink/75 sm:text-lg">
            Rated {site.google.rating} on Google from {site.google.reviewCount} parent
            reviews — most often for mock tests that feel like the real exam,
            and teaching that is kind as well as precise.
          </p>
        </div>

      </Shell>

      {/* Full-bleed, so the cards run off both edges and the loop has no
          visible start or end. The mask fades them out rather than cutting
          them at a hard line. */}
      <div
        className="relative mt-12 overflow-hidden"
        style={{
          maskImage: 'linear-gradient(90deg, transparent, #000 7%, #000 93%, transparent)',
          WebkitMaskImage: 'linear-gradient(90deg, transparent, #000 7%, #000 93%, transparent)',
        }}
      >
        {/* The spacing is a margin on each card, not a flex `gap`. A gap puts
            nine spaces between ten cards, so half the track is not a whole
            number of cards and the -50% slide lands slightly off — a visible
            jump once a lap. As a margin every card advances card+margin and
            half the track is exactly five of them. Track padding would break
            the same sum, so there is none; the mask handles the edges. */}
        <ul className="mx-marquee flex w-max">
          {[0, 1].flatMap((copy) =>
            shown.map((r, i) => (
              <li
                key={`${copy}-${r.id}`}
                aria-hidden={copy === 1}
                className="mr-5 w-[300px] shrink-0 sm:mr-6 sm:w-[348px]"
              >
                <figure className="flex h-full flex-col rounded-[26px] border-2 border-mx-navy/12 bg-white p-6 shadow-[0_8px_26px_rgba(27,35,80,.06)] sm:p-7">
                  <span className="flex gap-0.5 text-mx-brick" aria-label={`${r.rating} out of 5 stars`}>
                    {Array.from({ length: r.rating }).map((_, s) => <IconStar key={s} size={15} />)}
                  </span>

                  <blockquote className="mx mt-4 flex-1 text-[15px] font-medium leading-relaxed text-mx-ink/80">
                    {r.quote}
                  </blockquote>

                  <figcaption className="mt-6 flex items-center gap-3">
                    <span className={`mx-display grid h-10 w-10 shrink-0 place-items-center rounded-full text-[15px] ${BADGES[i % BADGES.length]}`}>
                      {r.name.charAt(0)}
                    </span>
                    <span className="mx min-w-0">
                      <span className="block text-[14px] font-semibold leading-tight text-mx-navy">{r.name}</span>
                      <span className="block text-[12px] font-medium text-mx-ink/55">{r.when}</span>
                    </span>
                  </figcaption>
                </figure>
              </li>
            )),
          )}
        </ul>
      </div>

      <Shell>
        <div className="mt-10 text-center">
          <Btn href={site.google.profileUrl} external variant="outline" size="lg">
            Read all {site.google.reviewCount} reviews on Google
          </Btn>
        </div>
      </Shell>
    </Band>
  );
}
