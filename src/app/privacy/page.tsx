import type { Metadata } from 'next';
import { Band, Shell } from '@/components/site/ui';
import { PageHero, Prose, PlainCard } from '@/components/site/page';
import { site, telLink, waLink, waMessages } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Privacy and Photo Policy',
  description:
    'What this website collects, how WhatsApp messages are handled, and how children’s photographs are used — only with written parent consent.',
  alternates: { canonical: '/privacy' },
};

/**
 * docs/06 §14, with one section removed and one simplified.
 *
 * "How long data is kept" is gone because there is no data to keep: this site
 * has no form that posts anywhere, no database, no analytics script and no
 * cookies of its own. Every enquiry leaves as a WhatsApp message, which means
 * the honest version of this page is shorter and stronger than the planned one.
 * If an enquiry form or analytics is ever added, this page needs a retention
 * paragraph the same day.
 *
 * Not legal advice, and the client still has to approve the wording — that is
 * in the brief and has not changed.
 */
export default function Page() {
  const updated = new Date('2026-11-30').toLocaleDateString('en-GB', {
    day: 'numeric', month: 'long', year: 'numeric',
  });

  return (
    <main>
      <PageHero
        art={1}
        kicker={`Last updated ${updated}`}
        title="Privacy and photo policy"
        intro="Plain English, and short, because this website collects almost nothing."
      />

      <Band tone="cream">
        <Shell>
          <div className="mx-auto max-w-3xl">
            <div className="grid gap-4 sm:grid-cols-3">
              <PlainCard title="No form">
                Nothing on this site posts your details to us. Every enquiry
                button opens WhatsApp or your phone’s dialler instead.
              </PlainCard>
              <PlainCard title="No tracking">
                No analytics, no advertising pixels and no cookies set by us.
              </PlainCard>
              <PlainCard title="No sharing">
                We do not sell, rent or pass on anything you send us.
              </PlainCard>
            </div>
          </div>
        </Shell>
      </Band>

      <Band tone="butter">
        <Shell>
          <Prose>
            <h2>What this website collects</h2>
            <p>
              Nothing. There is no enquiry form, no sign-up and no account. The
              buttons marked “Book a diagnostic assessment”, “Message us” and
              “Call” hand you over to WhatsApp or to your phone, with a message
              already typed that you can edit or delete before sending.
            </p>
            <p>
              Our hosting provider keeps ordinary server logs, as every website
              host does. Those are technical records — the page requested, the
              time, a browser type — and we do not use them to identify anyone.
            </p>

            <h2>When you message us on WhatsApp</h2>
            <p>
              WhatsApp is run by Meta, not by us, and your message travels through
              their service under{' '}
              <a href="https://www.whatsapp.com/legal/privacy-policy" target="_blank" rel="noopener">
                their privacy policy
              </a>. What you send reaches the phone at Learning Inn and is read by
              Hina.
            </p>
            <p>
              We use what you tell us — your child’s age, their class, what you
              are looking for — to answer you and to arrange an assessment. We do
              not use it for anything else, and we do not add you to a marketing
              list. Ask us to delete the conversation and we will.
            </p>

            <h2>Children’s photographs</h2>
            <p>
              <strong>
                A photograph of a child is only ever used with written consent
                from their parent or guardian.
              </strong>{' '}
              That applies to this website, to Instagram, and to anything printed.
            </p>
            <ul>
              <li>Consent is asked for separately. It is never bundled into enrolment.</li>
              <li>Saying no changes nothing about your child’s place or their classes.</li>
              <li>
                Consent can be withdrawn at any time, for any reason, without
                explaining why.
              </li>
              <li>
                We will not caption a photograph with a child’s full name, class
                or anything about their results.
              </li>
            </ul>
            <p>
              The photographs currently on this site are stock stand-ins, not
              children from the centre. They are labelled as such where they
              appear and will be replaced only once real consent is in hand.
            </p>

            <h3>Asking for a photograph to be removed</h3>
            <p>
              Message{' '}
              <a href={waLink(waMessages.general)} target="_blank" rel="noopener" data-event="whatsapp_click">
                {site.whatsapp.display} on WhatsApp
              </a>{' '}
              or call <a href={telLink} data-event="call_click">{site.phone.display}</a> and
              tell us which photograph. We take it down from this website
              straight away, and from Instagram as soon as we can get to the
              account. You do not need to give a reason.
            </p>

            <h2>Reviews</h2>
            <p>
              The parent reviews on this site were posted publicly on Google. We
              show them because Hina has asked each reviewer’s permission to
              repeat them here. If you wrote one and would rather it was not on
              this site, message us and it comes off.
            </p>

            <h2>Children using this site</h2>
            <p>
              This website is written for parents. It does not ask for anyone’s
              details, so a child visiting it gives us nothing either.
            </p>

            <h2>Changes, and how to reach us</h2>
            <p>
              If we ever add a form, analytics or anything else that collects
              details, this page will say so before it goes live. Any question
              about it goes to{' '}
              <a href={waLink(waMessages.general)} target="_blank" rel="noopener" data-event="whatsapp_click">
                {site.whatsapp.display}
              </a>{' '}
              or to {site.address.full}.
            </p>
            <p>
              This is a plain-English statement of how we work, not legal advice.
            </p>
          </Prose>
        </Shell>
      </Band>
    </main>
  );
}
