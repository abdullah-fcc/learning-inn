import Image from 'next/image';
import { Btn } from '../ui';
import { waLink, waMessages } from '@/lib/site';
import { photos } from '@/lib/photos';

/** Full-bleed photo band with the closing call to action. */
export function CtaPhoto() {
  return (
    <section className="relative isolate overflow-hidden">
      <Image
        src={photos.teacherClassroom.src}
        alt={photos.teacherClassroom.alt}
        fill
        sizes="100vw"
        className="-z-20 object-cover"
      />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(to_bottom,rgba(25,32,63,.55),rgba(25,32,63,.75))]" />

      <div className="px-5 py-24 text-center sm:py-32">
        <h2 className="text-balance text-[32px] font-extrabold leading-tight text-white sm:text-5xl">
          Let&rsquo;s get started
        </h2>
        <p className="mx-auto mt-4 max-w-md text-base text-white/80 sm:text-lg">
          One short assessment tells you where your child is now, and what to
          work on next.
        </p>
        <div className="mt-8">
          <Btn href={waLink(waMessages.assessment)} external event="whatsapp_click" variant="white" size="lg">
            Book a diagnostic assessment
          </Btn>
        </div>
      </div>
    </section>
  );
}
