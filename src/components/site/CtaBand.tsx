import { Shell, Shout, Btn } from './ui';
import { Cloud, Blob, ArchStack } from './art';
import { CloudDrift } from './CloudDrift';
import { waLink, waMessages } from '@/lib/site';

/**
 * The closing band, built the way the reference builds its "Next stop" panel:
 * a headline big enough to be the background rather than a line of type, set
 * in a pale tint of the band's own colour so it reads as a watermark, with
 * still white clouds laid over it and a character cropped at the corner. The
 * footer's panel tucks up over the bottom, so the colour carries on around it.
 *
 * The headline tint is the load-bearing choice. It has to be a lighter YELLOW,
 * not a cream: the clouds are pure white, and a near-white headline simply
 * disappears wherever one crosses it. The reference does the same thing — pale
 * lavender letters, white clouds — which is why its clouds can sit over the
 * type and still read as being in front of it.
 */
const TINT = '#FFE8AE';

/**
 * `above` is the colour of the band this one follows, because the cloud edge
 * hanging from its ceiling has to be painted in that colour — the scallop is
 * the bottom of the section ABOVE, reaching down into the yellow. Cream on
 * every page but /programmes, which ends on butter.
 */
export function CtaBand({ above = '#FFF8E8' }: { above?: string }) {
  return (
    /* The top padding has to clear the hanging clouds — 190px deep at lg,
       where the old pt-36 was 144px and left the headline against them. */
    <section className="relative overflow-hidden bg-mx-sun pt-[140px] text-mx-navy sm:pt-[230px] lg:pt-[290px]">
      {/* The join into this band used to be a straight horizontal line across
          the full width. Now the band above scallops down into it, and drifts
          sideways on scroll like the rest of the cloud edges. */}
      <CloudDrift side="top" fill={above} />
      {/* Clouds go in the gaps around the headline, never across it, and each
          one sits wholly inside the band — a cloud clipped by the section's own
          top edge reads as broken rather than as weather.

          This block is a child of the SECTION, not of the Shell. The Shell
          begins below the section's top padding, so an `inset-0` inside it put
          "the top of the band" level with the first line of type, which is how
          the top cloud ended up sitting on the letters.

          Each cloud clears the type on a different axis, which is what holds as
          the viewport changes. The top one is entirely ABOVE the first line:
          its bottom lands short of the padding the headline starts after, at
          every width. The other two sit beside the type, and are sized in `vw`
          because the headline is too — at 12vw its edges stay at a fixed
          fraction of the window, so a cloud measured in pixels is clear on a
          wide monitor and across a word on a narrow one. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        {/* The third cloud used to sit at top-3. That is inside the hanging
            edge now, so it read as a lump stuck to the scallop — it is gone,
            and the other two moved down clear of it. */}
        <Cloud fill="#FFFFFF" className="absolute left-[1%] top-[52%] hidden w-[min(18vw,340px)] sm:block" />
        <Cloud fill="#FFFFFF" className="absolute right-[2%] top-[36%] hidden w-[min(16vw,300px)] sm:block" />
      </div>

      <Shell className="relative text-center">
        {/* The headline carries the section. Broken by hand onto two lines, as
            the reference's is — left to wrap it would fill one very long line
            now that the container runs nearly the full width. Leading has to
            be crushed well below 1 at this size or the lines drift apart. */}
        <Shout
          className="!leading-[0.84] !text-[clamp(52px,12vw,190px)]"
          color="cream"
        >
          <span style={{ color: TINT }}>
            Let&rsquo;s get<br />growing
          </span>
        </Shout>

        <p className="mx relative mx-auto mt-8 max-w-md text-base font-medium sm:text-lg">
          One short assessment tells you where your child is now, and what to
          work on next.
        </p>

        <div className="relative mt-8">
          <Btn href={waLink(waMessages.assessment)} external event="whatsapp_click" variant="navy" size="lg" arrow>
            Book a diagnostic assessment
          </Btn>
        </div>
      </Shell>

      {/* The character sits at the bottom corner and is cut off by the band,
          the way the reference's is — it carries on under the footer panel
          that tucks up over this edge. */}
      <div className="relative mt-10 h-[150px] sm:mt-14 sm:h-[210px]">
        <ArchStack className="absolute bottom-0 left-[4%] w-[110px] sm:w-[160px]" />
        <Blob className="absolute -bottom-6 right-[6%] w-[190px] sm:w-[280px] lg:w-[330px]" />
      </div>
    </section>
  );
}
