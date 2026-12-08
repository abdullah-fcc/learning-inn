import { Shell, H2, IconBadge, ArrowLink, type ToneKey } from '../ui';
import { IconHeart, IconTarget, IconSparkle, IconSun } from '../icons';
import { photos, type Photo } from '@/lib/photos';
import Image from 'next/image';

type Feature = {
  tone: ToneKey;
  Icon: typeof IconHeart;
  title: string;
  body: string;
  link?: { href: string; label: string };
  photo: Photo;
};

const FEATURES: Feature[] = [
  {
    tone: 'coral',
    Icon: IconHeart,
    title: 'Taught by a former Aitchison teacher',
    body: 'Hina Adeel has 21 years of teaching behind her, and taught at Aitchison College before she started Learning Inn. She knows what the entrance test asks of a young child, and what helps them do their best on the day.',
    link: { href: '/about', label: "Read Hina's story" },
    photo: photos.teacherReading,
  },
  {
    tone: 'teal',
    Icon: IconTarget,
    title: 'Mock tests that feel like the real exam',
    body: 'Children sit regular mock tests under real conditions, covering English, Urdu, Maths and reasoning. By the day itself, nothing about the paper is a surprise.',
    link: { href: '/aitchison-preparation', label: 'See the Aitchison programme' },
    photo: photos.classroomUniform,
  },
  {
    tone: 'violet',
    Icon: IconSparkle,
    title: 'You always know how they are doing',
    body: 'After every mock you hear what went well and what to work on next — no guessing, and no waiting until the end of term to find out.',
    photo: photos.parentSofa,
  },
  {
    tone: 'grass',
    Icon: IconSun,
    title: 'Study and play, side by side',
    body: 'Learning here is not only worksheets. Children read, create, play football and celebrate together. It helps them settle, and it helps them focus.',
    link: { href: '/programmes/school-readiness', label: 'School Readiness, from age 3' },
    photo: photos.earlyYears,
  },
];

/** Hand-drawn connector that links one feature row to the next. */
function Connector({ flip }: { flip: boolean }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 220 150"
      className={`pointer-events-none mx-auto hidden h-[150px] w-[220px] text-line lg:block ${flip ? '-scale-x-100' : ''}`}
    >
      <path
        d="M20 0 C 20 60, 200 70, 200 150"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        className="dash-path"
      />
    </svg>
  );
}

export function Features() {
  return (
    <section className="py-16 sm:py-20 lg:py-24">
      <Shell>
        <ul className="space-y-16 lg:space-y-0">
          {FEATURES.map((f, i) => {
            const imageFirst = i % 2 === 1;
            return (
              <li key={f.title}>
                <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
                  <div className={`relative aspect-[4/3] overflow-hidden rounded-[28px] bg-soft ${imageFirst ? 'lg:order-1' : 'lg:order-2'}`}>
                    <Image
                      src={f.photo.src}
                      alt={f.photo.alt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 46vw"
                      className="object-cover"
                    />
                  </div>

                  <div className={imageFirst ? 'lg:order-2' : 'lg:order-1'}>
                    <IconBadge tone={f.tone} size="lg"><f.Icon size={25} /></IconBadge>
                    <H2 className="mt-5 max-w-[16ch]">{f.title}</H2>
                    <p className="mt-4 max-w-[46ch] text-base leading-relaxed text-ink-muted sm:text-lg">
                      {f.body}
                    </p>
                    {f.link && (
                      <p className="mt-6">
                        <ArrowLink href={f.link.href}>{f.link.label}</ArrowLink>
                      </p>
                    )}
                  </div>
                </div>

                {i < FEATURES.length - 1 && <Connector flip={imageFirst} />}
              </li>
            );
          })}
        </ul>
      </Shell>
    </section>
  );
}
