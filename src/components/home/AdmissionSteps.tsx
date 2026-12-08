import { Section, Shell, H2, Btn, IconBadge, type ToneKey } from '../ui';
import { IconWhatsApp, IconTarget, IconCalendar, IconCap } from '../icons';
import { site, waLink, waMessages } from '@/lib/site';

const STEPS: { tone: ToneKey; Icon: typeof IconTarget; title: string; body: string }[] = [
  { tone: 'teal', Icon: IconWhatsApp, title: 'Message us', body: 'Send a WhatsApp message with your child’s age and the class they are applying for.' },
  /* The assessment is paid (client Q4). How long it runs and what the parent
     is handed afterwards were not answered, so this step says neither. */
  { tone: 'coral', Icon: IconTarget, title: 'Diagnostic assessment', body: 'Your child sits an assessment so we can see where they are now. It is paid — message us and we will confirm the fee.' },
  { tone: 'violet', Icon: IconCalendar, title: 'A plan', body: 'We agree the right batch and level, and what the first few weeks will cover.' },
  { tone: 'grass', Icon: IconCap, title: 'Start classes', body: 'Your child joins the batch, with feedback for you after every mock test.' },
];

export function AdmissionSteps() {
  return (
    <Section tone="white" id="how-to-join">
      <Shell>
        <div className="mx-auto max-w-2xl text-center">
          <H2>Joining takes four steps</H2>
          <p className="mx-auto mt-4 max-w-lg text-base leading-relaxed text-ink-muted sm:text-lg">
            It starts with one short message. There is no form to fill in before
            you have spoken to us.
          </p>
        </div>

        <ol className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((s, i) => (
            <li key={s.title} className="rounded-[26px] border-2 border-line bg-white p-6">
              <div className="flex items-center gap-3">
                <IconBadge tone={s.tone}><s.Icon size={21} /></IconBadge>
                <span className="text-[13px] font-extrabold text-ink-muted">
                  Step {i + 1}
                </span>
              </div>
              <h3 className="mt-4 text-lg font-extrabold leading-snug">{s.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-ink-muted">{s.body}</p>
            </li>
          ))}
        </ol>

        <div className="mt-10 text-center">
          <Btn href={waLink(waMessages.assessment)} external event="whatsapp_click" size="lg">
            Book a diagnostic assessment
          </Btn>
        </div>
      </Shell>
    </Section>
  );
}
