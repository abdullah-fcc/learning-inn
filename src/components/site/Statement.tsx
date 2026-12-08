import { Shell, Shout, btnClass, BtnArrow } from './ui';
import { Cloud } from './art';
import { CurtainLink } from '../Curtain';

/**
 * The quiet beat between the hero and the rest of the page, in the shape of
 * the reference's own statement band: one oversized line in the display face,
 * a cloud over it, and a single pill.
 *
 * Cream rather than butter: the hero above is butter, and matching it made
 * the two read as one continuous block with no seam between them. Cream is a
 * half step lighter — enough to separate without competing with the hero, and
 * it sets up the green band below.
 *
 * The line deliberately restates copy that is already approved elsewhere on
 * the site rather than making a new claim — site.json keeps anything
 * unverified under `tbc` and out of the markup, and a mission statement is
 * exactly the kind of thing that quietly invents a fact.
 *
 * This line is also the home page's <h1>. The hero above it is an
 * illustration and a card — there is no headline up there to mark up — so the
 * first piece of real type on the page is this one, and it says what the
 * business is. The alternative, a visually hidden h1 in the hero, would put
 * the page's title somewhere no visitor ever sees it.
 */
export function Statement() {
  return (
    <section className="relative overflow-hidden bg-mx-cream py-24 text-center sm:py-32 lg:py-40">
      <Cloud
        fill="#FFFFFF"
        className="absolute left-[58%] top-[8%] w-[150px] sm:w-[210px] lg:w-[260px]"
      />

      <Shell className="relative">
        <Shout as="h1" className="mx-auto max-w-[18ch] !text-[36px] !leading-[0.92] sm:!text-[58px] lg:!text-[76px]">
          Preparation that feels like the real thing, from a teacher who taught
          there first.
        </Shout>

        <div className="mt-10">
          <CurtainLink href="/about" className={btnClass('brick', 'lg')}>
            About Learning Inn
            <BtnArrow />
          </CurtainLink>
        </div>
      </Shell>
    </section>
  );
}
