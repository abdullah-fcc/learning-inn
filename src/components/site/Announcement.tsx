import { Shell } from './ui';
import { IconArrowRight } from '../icons';
import { site, telLink, waLink, waMessages } from '@/lib/site';

/**
 * docs/06 lists an announcement bar as a site-wide element, but the reference
 * keeps its hero completely clear. So it sits immediately under the hero
 * instead of above it — still high on the page, still seasonal, still one edit.
 */
export function Announcement() {
  if (!site.announcement.enabled) return null;

  return (
    <div className="bg-mx-brick text-white">
      <Shell>
        <div className="mx flex flex-wrap items-center justify-center gap-x-4 gap-y-1 py-3 text-center text-[14px] font-semibold lg:justify-between lg:text-left">
          <p className="flex flex-wrap items-center justify-center gap-x-2">
            <span>{site.announcement.text}</span>
            <a
              href={waLink(waMessages.assessment)}
              target="_blank" rel="noopener" data-event="whatsapp_click"
              className="inline-flex items-center gap-1 underline underline-offset-2 hover:text-mx-sun"
            >
              {site.announcement.linkLabel}<IconArrowRight size={13} />
            </a>
          </p>
          <a href={telLink} data-event="call_click" className="hidden items-center gap-1.5 hover:text-mx-sun lg:flex">
            {site.phone.display}
          </a>
        </div>
      </Shell>
    </div>
  );
}
