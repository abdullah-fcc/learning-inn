import type { Metadata } from 'next';
import { Hero } from '@/components/site/Hero';
import { Statement } from '@/components/site/Statement';
import { CampBand } from '@/components/site/CampBand';
import { Community } from '@/components/site/Community';
import { Steps } from '@/components/site/Steps';
import { Faq } from '@/components/site/Faq';
import { CtaBand } from '@/components/site/CtaBand';
import { faqPageSchema } from '@/lib/site';

export const metadata: Metadata = {
  title: { absolute: 'Aitchison Preparation in Lahore · Learning Inn, Upper Mall' },
  description:
    'Aitchison entrance test preparation led by a former Aitchison teacher. Mock tests that feel like the real exam. Book a diagnostic assessment.',
  alternates: { canonical: '/' },
};

/**
 * Home.
 *
 * This was /variant/maxima until the client picked it over the first design.
 * The header and footer now live in the root layout, so every page carries the
 * same chrome; this file is only the sections.
 *
 * Two elements from docs/06 §Home are deliberately absent at the client's
 * request: the announcement bar and the trust row. Both components still exist
 * (`Announcement.tsx`, `TrustRow.tsx`) and drop straight back in above
 * <Statement /> if that changes.
 *
 * <StickyBar /> is absent too. It belonged to the first design's system — teal
 * pill, `border-line`, `text-ink-muted` — so here it read as a strip from
 * another website, and at 76px tall it cropped the hero card it sat in front
 * of. The CTA it carried is in the header at every width now.
 */
export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqPageSchema) }}
      />
      <main>
        <Hero />
        <Statement />
        <CampBand />
        <Steps />
        <Community />
        <Faq />
        <CtaBand />
      </main>
    </>
  );
}
