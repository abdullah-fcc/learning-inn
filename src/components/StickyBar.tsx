import { IconWhatsApp, IconPhone } from './icons';
import { site, telLink, waLink, waMessages } from '@/lib/site';

/** Mobile-only action bar. The header carries these from 1024px up. */
export function StickyBar({ message = waMessages.assessment }: { message?: string }) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-[1fr_1fr_1.5fr] border-t border-line bg-white/95 backdrop-blur pb-[env(safe-area-inset-bottom)] sm:hidden">
      <a
        href={waLink(waMessages.general)}
        target="_blank" rel="noopener" data-event="whatsapp_click"
        className="flex min-h-14 flex-col items-center justify-center gap-0.5 text-[11px] font-bold"
      >
        <IconWhatsApp size={19} className="text-whatsapp" />
        WhatsApp
      </a>
      <a
        href={telLink}
        data-event="call_click"
        aria-label={`Call ${site.phone.display}`}
        className="flex min-h-14 flex-col items-center justify-center gap-0.5 text-[11px] font-bold"
      >
        <IconPhone size={19} className="text-ink-muted" />
        Call
      </a>
      <a
        href={waLink(message)}
        target="_blank" rel="noopener" data-event="whatsapp_click"
        className="m-2 flex items-center justify-center rounded-full bg-teal text-[14px] font-bold text-white"
      >
        Book assessment
      </a>
    </div>
  );
}
