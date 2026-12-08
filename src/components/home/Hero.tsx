import Link from 'next/link';
import { Shell, PhotoFrame, IconBadge, type ToneKey } from '../ui';
import { IconStar, IconTarget, IconBook, IconPencil, IconCap, IconArrowRight } from '../icons';
import { photos } from '@/lib/photos';
import { site } from '@/lib/site';

/* "Get started as a…" from the reference, re-pointed at what a parent
   actually chooses here: the programme that fits their child. */
const ROUTES: { href: string; label: string; tone: ToneKey; Icon: typeof IconTarget }[] = [
  { href: '/aitchison-preparation', label: 'Aitchison Prep', tone: 'coral', Icon: IconTarget },
  { href: '/programmes/school-readiness', label: 'School Readiness', tone: 'teal', Icon: IconBook },
  { href: '/programmes/homework-help', label: 'Homework Help', tone: 'grass', Icon: IconPencil },
  { href: '/programmes/o-a-level', label: 'O & A Level', tone: 'violet', Icon: IconCap },
];

/* The scattered collage. Positions are hand-placed, and deliberately leave a
   hole around the centre-bottom so the line of copy sits in clear space. */
const COLLAGE = [
  { photo: photos.parentReading,    cls: 'left-[0.5%] top-[30%] h-[150px] w-[178px]', tilt: -5 },
  { photo: photos.earlyYears,       cls: 'left-[14%]  top-[2%]  h-[172px] w-[166px]', tilt: 3 },
  { photo: photos.parentSofa,       cls: 'left-[9%]   top-[64%] h-[132px] w-[188px]', tilt: 4 },
  { photo: photos.olderStudents,    cls: 'left-[30%]  top-[0%]  h-[158px] w-[232px]', tilt: -2 },
  { photo: photos.classroomUniform, cls: 'left-[23%]  top-[54%] h-[144px] w-[210px]', tilt: -3 },
  { photo: photos.childrenBooks,    cls: 'left-[56%]  top-[0%]  h-[166px] w-[198px]', tilt: 4 },
  { photo: photos.teacherClassroom, cls: 'left-[74%]  top-[2%]  h-[140px] w-[190px]', tilt: 5 },
  { photo: photos.teacherReading,   cls: 'right-[16%] top-[48%] h-[146px] w-[204px]', tilt: -4 },
  { photo: photos.childFloor,       cls: 'right-[1%]  top-[26%] h-[124px] w-[146px]', tilt: 6 },
  { photo: photos.parentDaughter,   cls: 'right-[3%]  top-[66%] h-[128px] w-[176px]', tilt: -3 },
];

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-12 sm:pt-16">
      <Shell wide>
        {/* ---- Headline ---- */}
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="text-balance text-[34px] font-extrabold leading-[1.08] sm:text-5xl lg:text-[56px]">
            Where children get ready for Aitchison
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-pretty text-base leading-relaxed text-ink-muted sm:text-lg">
            Taught by a former Aitchison teacher, minutes from the College.
            English, Urdu, Maths and reasoning — with mock tests that feel like
            the real exam.
          </p>
        </div>

        {/* ---- Programme picker ---- */}
        <div className="mt-10">
          <p className="text-center text-sm font-extrabold text-ink">Find the right programme…</p>
          <ul className="mx-auto mt-4 grid max-w-2xl grid-cols-2 gap-3 sm:grid-cols-4">
            {ROUTES.map(({ href, label, tone, Icon }) => (
              <li key={href}>
                <Link
                  href={href}
                  className="group flex h-full flex-col items-center gap-2.5 rounded-2xl border-2 border-line bg-white px-3 py-5 text-center transition hover:-translate-y-0.5 hover:border-ink/20 hover:shadow-[0_10px_24px_rgba(25,32,63,.09)]"
                >
                  <IconBadge tone={tone}><Icon size={22} /></IconBadge>
                  <span className="text-[13px] font-extrabold leading-tight sm:text-sm">{label}</span>
                  <IconArrowRight
                    size={15}
                    className="text-ink-muted transition-transform duration-300 group-hover:translate-x-1"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* ---- Rating ---- */}
        <a
          href={site.google.profileUrl}
          target="_blank"
          rel="noopener"
          className="mx-auto mt-8 flex w-fit flex-col items-center gap-1"
        >
          <span className="flex gap-0.5 text-star" aria-hidden="true">
            {Array.from({ length: 5 }).map((_, i) => <IconStar key={i} size={19} />)}
          </span>
          <span className="text-[13px] font-bold text-ink-muted">
            {site.google.reviewCount} Google reviews · rated {site.google.rating}
          </span>
        </a>
      </Shell>

      {/* ---- Scattered photo collage ---- */}
      <div className="relative mt-12 sm:mt-14">
        {/* Mobile: a simple scrolling strip. */}
        <ul className="flex gap-3 overflow-x-auto px-5 pb-4 [scrollbar-width:none] lg:hidden [&::-webkit-scrollbar]:hidden">
          {COLLAGE.slice(0, 6).map(({ photo }, i) => (
            <li key={photo.src} className="shrink-0">
              <PhotoFrame
                src={photo.src}
                alt={photo.alt}
                tilt={i % 2 ? 2.5 : -2.5}
                sizes="150px"
                className="relative h-[132px] w-[150px]"
                priority={i < 2}
              />
            </li>
          ))}
        </ul>

        {/* Desktop: the scattered arrangement, with the line of copy in the gap. */}
        <div className="relative mx-auto hidden h-[450px] max-w-[1480px] lg:block">
          {COLLAGE.map(({ photo, cls, tilt }, i) => (
            <PhotoFrame
              key={photo.src}
              src={photo.src}
              alt={photo.alt}
              tilt={tilt}
              sizes="230px"
              priority={i < 3}
              className={`absolute ${cls}`}
            />
          ))}
          <p className="absolute left-1/2 top-[56%] w-[280px] -translate-x-1/2 text-center text-[26px] font-extrabold leading-[1.15]">
            Kind teaching,
            <br />
            serious preparation
          </p>
        </div>
      </div>
    </section>
  );
}
