import Link from 'next/link';
import Image from 'next/image';
import { Section, Shell, H2 } from '../ui';
import { IconCheck, IconArrowRight } from '../icons';
import { programmes } from '@/lib/site';
import { photos } from '@/lib/photos';

/* Photo and accent per programme, in the order they appear in programmes.json. */
const ART: Record<string, { photo: { src: string; alt: string }; ring: string }> = {
  'aitchison-preparation': { photo: photos.classroomDesks, ring: 'hover:border-coral' },
  'school-readiness':      { photo: photos.earlyYears,     ring: 'hover:border-teal' },
  'homework-help':         { photo: photos.childrenBooks,  ring: 'hover:border-grass' },
  'o-a-level':             { photo: photos.olderStudents,  ring: 'hover:border-violet' },
  'english-ielts':         { photo: photos.teacherClassroom, ring: 'hover:border-sun' },
  'summer-camp':           { photo: photos.parentKidsBook, ring: 'hover:border-orange' },
};

export function Programmes() {
  return (
    <Section tone="soft" id="programmes">
      <Shell>
        <div className="mx-auto max-w-2xl text-center">
          <H2>Programmes for ages 3 to O Level</H2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-ink-muted sm:text-lg">
            One centre from a first day at school to O Level. Choose by your
            child&rsquo;s age, or message us and tell us where they are now.
          </p>
        </div>

        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {programmes.map((p) => {
            const art = ART[p.slug];
            return (
              <li key={p.slug}>
                <Link
                  href={p.href}
                  className={`group flex h-full flex-col overflow-hidden rounded-[26px] border-2 border-line bg-white transition hover:-translate-y-1 hover:shadow-[0_14px_32px_rgba(25,32,63,.10)] ${art.ring}`}
                >
                  <div className="relative aspect-[16/10] bg-soft">
                    <Image
                      src={art.photo.src}
                      alt={art.photo.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover"
                    />
                  </div>

                  <div className="flex flex-1 flex-col gap-3 p-6">
                    <span className="w-fit rounded-full bg-soft px-3 py-1.5 text-[12px] font-extrabold text-ink-muted">
                      {p.ageChip}
                    </span>
                    <h3 className="text-xl font-extrabold leading-snug">{p.title}</h3>
                    <p className="text-[15px] leading-relaxed text-ink-muted">{p.line}</p>

                    {p.points.length > 0 && (
                      <ul className="mt-1 space-y-2">
                        {p.points.map((pt) => (
                          <li key={pt} className="flex gap-2.5 text-[14px] leading-snug">
                            <IconCheck size={16} className="mt-0.5 shrink-0 text-grass" />
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    <span className="mt-auto inline-flex items-center gap-1.5 pt-3 text-sm font-bold text-teal">
                      View programme
                      <IconArrowRight size={15} className="transition-transform duration-300 group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      </Shell>
    </Section>
  );
}
