import { Band, Shell, Shout, Btn, Photo, ArrowLink } from './ui';
import { Cloud } from './art';
import { photos, type Photo as P } from '@/lib/photos';

type Feature = {
  kicker: string; title: string; body: string; photo: P;
  chip: string; slab: string; link?: { href: string; label: string };
};

const FEATURES: Feature[] = [
  {
    kicker: 'The teacher',
    title: 'She taught there first',
    chip: 'bg-mx-brick text-white',
    slab: 'var(--color-mx-brick)',
    body: 'Hina Adeel has 21 years of teaching behind her, and taught at Aitchison College before she started Learning Inn. She knows what the entrance test asks of a young child, and what helps them do their best on the day.',
    photo: photos.teacherReading,
    link: { href: '/about', label: "Read Hina's story" },
  },
  {
    kicker: 'The method',
    title: 'Practice that feels real',
    chip: 'bg-mx-teal text-white',
    slab: 'var(--color-mx-teal)',
    body: 'Children sit regular mock tests under real conditions, covering English, Urdu, Maths and reasoning. By the day itself, nothing about the paper is a surprise.',
    photo: photos.classroomUniform,
    link: { href: '/aitchison-preparation', label: 'See the Aitchison programme' },
  },
  {
    kicker: 'For parents',
    title: 'You always know',
    chip: 'bg-mx-lav text-white',
    slab: 'var(--color-mx-lav)',
    body: 'After every mock you hear what went well and what to work on next — no guessing, and no waiting until the end of term to find out.',
    photo: photos.parentSofa,
  },
  {
    kicker: 'Every day',
    title: 'Study and play',
    chip: 'bg-mx-grass text-white',
    slab: 'var(--color-mx-grass)',
    body: 'Learning here is not only worksheets. Children read, create, play football and celebrate together. It helps them settle, and it helps them focus.',
    photo: photos.earlyYears,
    link: { href: '/programmes/school-readiness', label: 'School Readiness, from age 3' },
  },
];

export function Features() {
  return (
    <Band tone="butter">
      <Cloud className="mx-drift absolute right-[4%] top-[3%] w-[150px] opacity-60" fill="#FFF8E8" />
      <Shell>
        <div className="mx-auto max-w-2xl text-center">
          <Shout>The first years matter most</Shout>
          <p className="mx mx-auto mt-5 max-w-lg text-base font-medium leading-relaxed text-mx-ink/75 sm:text-lg">
            Four things Learning Inn does differently, and what each one means
            for your child.
          </p>
        </div>

        {/* Two up, not four stacked. As alternating full-width rows this
            section ran about 3,400px on a laptop — one screen per feature,
            most of it empty beside a very large photo. Pairing them cuts that
            to roughly a third while keeping every piece of copy.

            The card carries the decoration instead of the layout: a hard
            offset shadow in the feature's own colour, the thick navy border
            the rest of the site uses, the number badged on the photo and the
            chip beside it. */}
        <ul className="mt-14 grid gap-10 sm:grid-cols-2 lg:mt-16 lg:gap-12">
          {FEATURES.map((f, i) => (
            <li key={f.title} className="relative">
              <div
                className="flex h-full flex-col overflow-hidden rounded-[32px] border-[5px] border-mx-navy bg-mx-cream"
                style={{ boxShadow: `10px 10px 0 0 ${f.slab}` }}
              >
                <div className="relative">
                  <Photo
                    src={f.photo.src}
                    alt={f.photo.alt}
                    sizes="(max-width: 640px) 100vw, 45vw"
                    className="aspect-[16/10] border-b-[5px] border-mx-navy"
                  />
                  <span className="mx-display absolute left-4 top-4 grid h-12 w-12 place-items-center rounded-full border-[4px] border-mx-navy bg-mx-cream text-[17px] text-mx-navy">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className={`mx absolute right-4 top-4 rounded-full px-4 py-1.5 text-[11px] font-semibold uppercase tracking-wider ${f.chip}`}>
                    {f.kicker}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <Shout className="!text-[28px] sm:!text-[34px]" color="navy">
                    {f.title}
                  </Shout>
                  <p className="mx mt-3 text-[15px] font-medium leading-relaxed text-mx-ink/75 sm:text-base">
                    {f.body}
                  </p>
                  {f.link && (
                    <p className="mt-5">
                      <ArrowLink href={f.link.href} className="!text-mx-brick hover:!text-mx-navy">
                        {f.link.label}
                      </ArrowLink>
                    </p>
                  )}
                </div>
              </div>
            </li>
          ))}
        </ul>

        <div className="mt-16 text-center">
          <Btn href="/programmes" variant="navy" size="lg" arrow>See every programme</Btn>
        </div>
      </Shell>
    </Band>
  );
}
