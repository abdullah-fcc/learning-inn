import { Shell, H2, ArrowLink } from '../ui';
import { IconShield, IconCheck } from '../icons';

const POINTS = [
  'Photographs of children are published only with written parent consent',
  'Consent can be withdrawn at any time, and the photo comes down',
  'Enquiries reach Hina directly — they are not stored or sold on',
];

export function Safety() {
  return (
    <section className="py-16 sm:py-20 lg:py-24">
      <Shell>
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <span className="inline-grid h-12 w-12 place-items-center rounded-2xl bg-teal-soft text-teal">
              <IconShield size={24} />
            </span>
            <H2 className="mt-5 max-w-[14ch]">Safe — and always with your consent</H2>
            <p className="mt-4 max-w-[46ch] text-base leading-relaxed text-ink-muted sm:text-lg">
              Learning Inn is an independent centre, and children&rsquo;s privacy is
              treated as seriously as their learning.
            </p>
            <p className="mt-6">
              <ArrowLink href="/privacy">Read our privacy and photo policy</ArrowLink>
            </p>
          </div>

          <ul className="grid gap-3">
            {POINTS.map((p) => (
              <li key={p} className="flex items-start gap-3 rounded-2xl border-2 border-line bg-white p-5">
                <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-grass-soft text-grass">
                  <IconCheck size={14} />
                </span>
                <span className="text-[15px] font-medium leading-relaxed">{p}</span>
              </li>
            ))}
          </ul>
        </div>
      </Shell>
    </section>
  );
}
