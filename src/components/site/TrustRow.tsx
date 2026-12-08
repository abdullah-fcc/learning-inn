import { Shell } from './ui';
import { IconStar, IconBook, IconPin, IconUsers } from '../icons';
import { site } from '@/lib/site';

/* Restored from docs/06 §2. Verified facts only — the experience claim (M1)
   stays out until Hina confirms the years. */
const ITEMS = [
  { Icon: IconStar, text: `${site.google.rating} on Google · ${site.google.reviewCount} reviews` },
  { Icon: IconBook, text: 'Taught by a former Aitchison teacher' },
  { Icon: IconPin, text: 'Minutes from Aitchison College' },
  { Icon: IconUsers, text: site.ageRange },
];

export function TrustRow() {
  return (
    <section aria-label="At a glance" className="bg-mx-navy text-mx-cream">
      <Shell>
        <ul className="grid gap-x-8 gap-y-3 py-5 sm:grid-cols-2 lg:flex lg:items-center lg:justify-between">
          {ITEMS.map(({ Icon, text }) => (
            <li key={text} className="mx flex items-center gap-2.5 text-[14px] font-semibold">
              <Icon size={18} className="text-mx-sun" />
              {text}
            </li>
          ))}
        </ul>
      </Shell>
    </section>
  );
}
