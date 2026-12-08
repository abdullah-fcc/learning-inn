import siteData from '@/data/site.json';
import programmeData from '@/data/programmes.json';
import faqData from '@/data/faq.json';
import reviewData from '@/data/reviews.json';

export const site = siteData;

/** Canonical origin. Update when the domain decision (D5 in docs/11) is final. */
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? 'https://learninginnhina.com';

/* ------------------------------------------------------------------ contact */

/** Build a wa.me link with a prefilled message (docs/03 §9). */
export function waLink(message?: string): string {
  const base = `https://wa.me/${site.whatsapp.number}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export const telLink = `tel:${site.phone.e164}`;

/** The standard prefilled WhatsApp messages, kept in one place. */
export const waMessages = {
  assessment:
    "Hello, I'd like to book a diagnostic assessment at Learning Inn. My child is ___ years old.",
  aitchison:
    "Hello, I'd like to book a diagnostic assessment for Aitchison preparation. My child is in class ___ and is ___ years old.",
  schoolReadiness:
    "Hello, I'd like to know about the School Readiness Program for my child aged ___.",
  homework:
    "Hello, I'd like to ask about homework help and regular classes for my child in class ___.",
  oaLevel: "Hello, I'm looking for O/A Level coaching in ___ (subject).",
  english: "Hello, I'd like to ask about the English and IELTS courses.",
  summerCamp: "Hello, please tell me when Summer Camp registration opens.",
  general: "Hello, I'd like to ask about classes at Learning Inn.",
  batch: "Hello, I'd like to ask about the next Aitchison batch and timings.",
} as const;

export type WaMessageKey = keyof typeof waMessages;

/* ----------------------------------------------------------------- content */

export const programmes = programmeData.items;

/** Only questions we can honestly answer. A `null` answer never renders —
 *  the row is absent, not shown as an empty or 'TBC' entry. */
export const faqTabs = faqData.tabs
  .map((tab) => ({
    ...tab,
    questions: tab.questions.filter((q): q is typeof q & { a: string } => Boolean(q.a)),
  }))
  .filter((tab) => tab.questions.length > 0);

/** The answered questions from one tab, for a page that only wants its own.
 *  Pass the tab id from faq.json ('aitchison', 'getting-started', 'classes',
 *  'fees', 'centre'). Returns [] if every question in it is still blank, which
 *  is why each caller guards on length — PageFaq renders nothing for an empty
 *  list rather than an empty panel. */
export function faqByTab(id: string) {
  return faqTabs.find((t) => t.id === id)?.questions ?? [];
}

/** Pick named questions across tabs, in the order given.
 *
 *  Throws on a question that does not match, rather than quietly dropping it.
 *  Every caller is a server component, so a mistyped string — a curly
 *  apostrophe where faq.json has a straight one, say — fails `next build`
 *  instead of shipping a page with a silently missing row. A question that
 *  exists but has no answer yet is a miss too: those are still blocked on the
 *  client and must not appear. */
export function faqPick(...questions: string[]) {
  const all = faqTabs.flatMap((t) => t.questions);
  return questions.map((q) => {
    const found = all.find((item) => item.q === q);
    if (!found) throw new Error(`faqPick: no answered question matches ${JSON.stringify(q)}`);
    return found;
  });
}

/** How many drafted questions are still blocked on the client.
 *  Nothing renders this — it is an audit figure, the FAQ counterpart of
 *  reviews.parentConsentPending. Blank questions are simply absent from
 *  the page rather than shown as a 'TBC' row. */
export const faqPendingCount = faqData.tabs.reduce(
  (n, tab) => n + tab.questions.filter((q) => !q.a).length,
  0,
);

/**
 * Reviews the client has cleared for the site.
 *
 * The gate used to be `consent` — written permission from the parent who wrote
 * the review. That is still outstanding (Hina's answer to question 14 was that
 * we MAY contact them, not that they had agreed), so the flag that decides what
 * renders is now `publish`: her own decision to show reviews of her business.
 * reviews.json keeps both, and says plainly which is which.
 *
 * `parentConsentPending` is the count that still needs chasing before launch —
 * nothing on the page reads it, it is there so the build can be audited.
 */
export const reviews = {
  live: reviewData.items.filter((r) => r.publish),
  preview: reviewData.items,
  get parentConsentPending() {
    return reviewData.items.filter((r) => r.publish && !r.consent).length;
  },
};

/* ------------------------------------------------------------------ schema */

const orgId = `${SITE_URL}/#organization`;

/** EducationalOrganization + LocalBusiness. NAP matches site.json exactly (docs/11 §5). */
export const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': ['EducationalOrganization', 'LocalBusiness'],
  '@id': orgId,
  name: site.name,
  description: site.description,
  url: `${SITE_URL}/`,
  telephone: site.phone.e164,
  address: {
    '@type': 'PostalAddress',
    streetAddress: site.address.street,
    addressLocality: site.address.locality,
    addressRegion: site.address.region,
    postalCode: site.address.postalCode,
    addressCountry: site.address.country,
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: site.address.geo.lat,
    longitude: site.address.geo.lng,
  },
  sameAs: [site.social.instagram, site.social.facebook].filter(Boolean),
  openingHoursSpecification: site.hours.schema,
  // No email: the address has never been confirmed (site.json → open.email).
  // No AggregateRating: republishing Google's rating as schema breaks their rules.
};

export const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${SITE_URL}/#website`,
  name: site.name,
  url: `${SITE_URL}/`,
  publisher: { '@id': orgId },
  inLanguage: 'en',
};

export function breadcrumbSchema(trail: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [{ name: 'Home', path: '/' }, ...trail].map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: `${SITE_URL}${item.path === '/' ? '' : item.path}`,
    })),
  };
}

/** FAQPage schema. Built from the same list the page renders, so they cannot drift. */
export const faqPageSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqTabs.flatMap((tab) =>
    tab.questions.map((q) => ({
      '@type': 'Question',
      name: q.q,
      acceptedAnswer: { '@type': 'Answer', text: q.a },
    })),
  ),
};
