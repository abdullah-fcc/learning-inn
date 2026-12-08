import { Shell, Btn } from '../ui';
import { IconSun } from '../icons';

/** Seasonal promo, in the slot the reference gives its product band. */
export function PromoBand() {
  return (
    <section className="py-6 sm:py-10">
      <Shell>
        <div className="relative overflow-hidden rounded-[32px] bg-lilac px-6 py-14 text-center sm:px-10 sm:py-16">
          {/* soft confetti shapes */}
          <span aria-hidden="true" className="absolute left-[8%] top-[18%] h-10 w-10 rounded-xl bg-sun/30 [transform:rotate(14deg)]" />
          <span aria-hidden="true" className="absolute right-[10%] top-[22%] h-8 w-8 rounded-lg bg-coral/25 [transform:rotate(-12deg)]" />
          <span aria-hidden="true" className="absolute bottom-[16%] left-[16%] h-7 w-7 rounded-full bg-teal/25" />
          <span aria-hidden="true" className="absolute bottom-[22%] right-[16%] h-9 w-9 rounded-xl bg-grass/25 [transform:rotate(20deg)]" />

          <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-[12px] font-extrabold uppercase tracking-wider text-violet">
            <IconSun size={15} /> Summer Camp
          </span>

          <p className="mt-6 text-[40px] font-extrabold leading-none text-violet sm:text-6xl">
            Engage · Explore · Evolve
          </p>
          <p className="mx-auto mt-5 max-w-md text-base text-ink-muted sm:text-lg">
            A summer of learning and play for boys and girls aged 3 to 14.
          </p>

          <div className="mt-8">
            <Btn href="/programmes/summer-camp" variant="violet" size="lg">
              See Summer Camp
            </Btn>
          </div>

          <p className="mt-5 text-[13px] text-ink-muted">
            2026 ran from 1 June, Mon–Fri 2–5 PM, at PKR 10,000 per week. Message us for 2027 dates.
          </p>
        </div>
      </Shell>
    </section>
  );
}
