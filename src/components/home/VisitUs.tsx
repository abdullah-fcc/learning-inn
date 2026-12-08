import Image from 'next/image';
import { Section, Shell, H2, Btn } from '../ui';
import { IconPin, IconPhone, IconClock } from '../icons';
import { site, telLink, waLink, waMessages } from '@/lib/site';
import { photos } from '@/lib/photos';

export function VisitUs() {
  const hours = site.hours;

  return (
    <Section tone="mist" id="visit">
      <Shell>
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <H2 className="max-w-[16ch]">Come and see the centre</H2>
            <p className="mt-4 max-w-[44ch] text-base leading-relaxed text-ink-muted sm:text-lg">
              We are on Street B in Upper Mall Scheme, minutes from Aitchison
              College. You are welcome to visit before you decide.
            </p>

            <ul className="mt-8 space-y-4">
              <li className="flex gap-3 text-[15px] leading-relaxed">
                <IconPin size={20} className="mt-0.5 shrink-0 text-teal" />
                <span className="font-medium">
                  {site.address.street}<br />{site.address.locality} {site.address.postalCode}
                </span>
              </li>
              <li className="flex gap-3 text-[15px] leading-relaxed">
                <IconPhone size={20} className="mt-0.5 shrink-0 text-teal" />
                <a href={telLink} data-event="call_click" className="font-medium hover:text-teal">
                  {site.phone.display}
                </a>
              </li>
              <li className="flex gap-3 text-[15px] leading-relaxed">
                <IconClock size={20} className="mt-0.5 shrink-0 text-teal" />
                <span className="font-medium">
                  {hours.display}
                  <span className="block font-normal text-ink-muted">{hours.closedDisplay}</span>
                </span>
              </li>
            </ul>

            <div className="mt-8 flex flex-wrap gap-3">
              <Btn href={site.address.directionsUrl} external event="directions_click">
                Get directions
              </Btn>
              <Btn href={waLink(waMessages.general)} external event="whatsapp_click" variant="outline">
                WhatsApp us
              </Btn>
            </div>
          </div>

          <div className="relative aspect-[4/3] overflow-hidden rounded-[28px] bg-white">
            <Image
              src={photos.classroomDesks.src}
              alt={photos.classroomDesks.alt}
              fill
              sizes="(max-width: 1024px) 100vw, 46vw"
              className="object-cover"
            />
            <p className="absolute bottom-4 left-4 right-4 rounded-2xl bg-white/92 px-4 py-3 text-[13px] font-bold backdrop-blur">
              Stand-in photo · a map of the centre goes here once it is generated
            </p>
          </div>
        </div>
      </Shell>
    </Section>
  );
}
