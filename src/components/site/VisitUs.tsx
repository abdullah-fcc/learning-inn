import { Band, Shell, Shout, Btn, Photo } from './ui';
import { IconPin, IconPhone, IconClock } from '../icons';
import { site, telLink, waLink, waMessages } from '@/lib/site';
import { photos } from '@/lib/photos';

export function VisitUs() {
  const hours = site.hours;
  return (
    <Band tone="cream" id="visit">
      <Shell>
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <Shout color="navy" className="!text-[34px] sm:!text-[50px]">Come and see us</Shout>
            <p className="mx mt-5 max-w-[42ch] text-base font-medium leading-relaxed text-mx-ink/75 sm:text-lg">
              We are on Street B in Upper Mall Scheme, minutes from Aitchison
              College. You are welcome to visit before you decide.
            </p>

            <ul className="mx mt-8 space-y-4 text-[15px] font-medium">
              <li className="flex gap-3">
                <IconPin size={20} className="mt-0.5 shrink-0 text-mx-brick" />
                <span>{site.address.street}<br />{site.address.locality} {site.address.postalCode}</span>
              </li>
              <li className="flex gap-3">
                <IconPhone size={20} className="mt-0.5 shrink-0 text-mx-brick" />
                <a href={telLink} data-event="call_click" className="hover:text-mx-brick">{site.phone.display}</a>
              </li>
              <li className="flex gap-3">
                <IconClock size={20} className="mt-0.5 shrink-0 text-mx-brick" />
                <span>
                  {hours.display}
                  <span className="block text-mx-ink/60">{hours.closedDisplay}</span>
                </span>
              </li>
            </ul>

            <div className="mt-8 flex flex-wrap gap-3">
              <Btn href={site.address.directionsUrl} external event="directions_click" variant="navy">Get directions</Btn>
              <Btn href={waLink(waMessages.general)} external event="whatsapp_click" variant="outline">WhatsApp us</Btn>
            </div>
          </div>

          <div className="relative">
            <Photo
              src={photos.classroomDesks.src}
              alt={photos.classroomDesks.alt}
              className="aspect-[4/3] rounded-[30px] border-[5px] border-mx-navy"
            />
            <p className="mx absolute bottom-4 left-4 right-4 rounded-2xl bg-mx-cream/95 px-4 py-3 text-[13px] font-semibold text-mx-navy">
              Stand-in photo · a map of the centre goes here once it is generated
            </p>
          </div>
        </div>
      </Shell>
    </Band>
  );
}
