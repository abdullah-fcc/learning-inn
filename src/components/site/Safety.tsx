import { Band, Shell, Shout, Card, ArrowLink } from './ui';
import { IconShield, IconCheck } from '../icons';

const POINTS = [
  'Photographs of children are published only with written parent consent',
  'Consent can be withdrawn at any time, and the photo comes down',
  'Enquiries reach Hina directly — they are not stored or sold on',
];

export function Safety() {
  return (
    <Band tone="cream">
      <Shell>
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <span className="grid h-14 w-14 place-items-center rounded-2xl bg-mx-teal text-white">
              <IconShield size={26} />
            </span>
            <Shout color="navy" className="mt-6 !text-[34px] sm:!text-[46px]">
              Safe, and always with your consent
            </Shout>
            <p className="mx mt-5 max-w-[44ch] text-base font-medium leading-relaxed text-mx-ink/75 sm:text-lg">
              Learning Inn is an independent centre, and children&rsquo;s privacy is
              treated as seriously as their learning.
            </p>
            <p className="mt-6">
              <ArrowLink href="/privacy" className="!text-mx-brick hover:!text-mx-navy">
                Read our privacy and photo policy
              </ArrowLink>
            </p>
          </div>

          <ul className="grid gap-4">
            {POINTS.map((p) => (
              <Card key={p} tone="butter" className="flex items-start gap-4 border-[4px] border-mx-navy p-5">
                <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-mx-grass text-white">
                  <IconCheck size={15} />
                </span>
                <span className="mx text-[15px] font-medium leading-relaxed">{p}</span>
              </Card>
            ))}
          </ul>
        </div>
      </Shell>
    </Band>
  );
}
