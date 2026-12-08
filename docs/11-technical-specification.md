# 11 · Technical specification

**Status:** Draft for approval
**Principle:** an informational site with one form. Keep it static, fast and cheap to run. No database, no logins, no payments.

---

## 1. Recommended stack

| Layer | Choice | Why |
| --- | --- | --- |
| Framework | **Astro** (static output, latest stable at build time) | Builds plain HTML pages with almost no JavaScript. Best fit for a content site that must be fast on Pakistani mobile networks. Easy to add small interactive parts (FAQ tabs, slider, stepper) only where needed |
| Styling | Plain CSS with design tokens (custom properties from 10-design-system.md), one global file + component styles | No extra framework needed for 13 pages. Tokens give light and dark mode for free |
| Interactive parts | Small vanilla TypeScript scripts (tabs, accordion, slider, stepper, menu) | No React needed. Each script under 5 KB |
| Content | Markdown and JSON files in the repo (programmes, FAQ, reviews, announcement bar, contact details) | One source for every fact. Changing the phone number is one edit |
| Images | Astro's built-in image pipeline (AVIF/WebP, responsive sizes, lazy loading) | Small, sharp images without extra services |
| Fonts | Fraunces and Plus Jakarta Sans, self-hosted (subset, only weights used) | Faster and more private than loading from Google at runtime |
| Hosting | **Vercel** (Maxxlab's usual host) | Free or low tier is enough. Global CDN, HTTPS, preview links for client review |
| Form handling | One serverless function on Vercel | Sends each enquiry by email to the client. No database |
| Email service | Resend (or the client's existing email provider) | Simple API, free tier covers this volume |
| Version control | GitHub (Maxxlab organisation) | Preview deploy per change |

**Rejected options**
- *Next.js:* more than this site needs. More JavaScript shipped to phones.
- *WordPress:* the old site's `?page_id=` URLs suggest WordPress. It needs updates, plugins and security patching. Only worth it if Hina must edit pages herself every week (see decision D3).
- *Webflow / Framer:* monthly cost and less control over speed and schema.

---

## 2. Architecture

```
src/
  content/
    programmes/        aitchison.md, school-readiness.md, …   (frontmatter: ages, timings, faq)
    guide/             admission-guide.md
    reviews.json       (only reviews with permission)
    faq.json           (5 tabs × 5)
    site.json          (name, address, phone, WhatsApp, hours, socials, announcement)
  components/
    Header, MobileMenu, StickyBar, Footer, AnnouncementBar,
    Button, WhatsAppLink, Card, ProgrammeCard, AgeChip, MethodCard,
    ReviewCard, ReviewSlider, Stepper, FaqTabs, Accordion, Breadcrumb,
    CtaBand, MapBlock, CredentialsBlock, ImagePlaceholder, EnquiryForm
  layouts/
    Base.astro (head, SEO, schema, analytics slots)
    Programme.astro · Article.astro · Profile.astro · Conversion.astro · Utility.astro
  pages/
    index, about, aitchison-preparation/index, aitchison-preparation/admission-guide,
    programmes/index, programmes/[slug], reviews, admissions, contact, privacy, 404
  styles/ tokens.css, base.css
api/
  enquiry.ts            (serverless: validate, spam check, send email)
public/
  robots.txt, llms.txt, favicons, og images
```

- **Routing:** file-based. Programme pages built from one template (`[slug]`) and the content files.
- **One source of truth:** contact details live only in `site.json`. Header, footer, Contact page, schema and WhatsApp links all read from it.
- **Hide-until-ready:** sections whose content is missing (results, team, hours) are switched off by a flag in the content file, so nothing shows as an empty box.

---

## 3. Forms and backend

| Item | Decision |
| --- | --- |
| Endpoint | `POST /api/enquiry` (Vercel function) |
| Validation | Same rules on the page and on the server (see 07) |
| Spam | Honeypot field + minimum fill time + rate limit per IP |
| Delivery | Email to the client's address (`TBC`) with name, WhatsApp number, child's age, programme, message, page it came from |
| Storage | None. Emails are the record |
| Fallback | If the function fails, the page shows the WhatsApp link with the message prefilled |
| Optional later | Push enquiries to a CRM (for example GoHighLevel via Minilabs) or a Google Sheet |

---

## 4. Integrations

| Integration | Method |
| --- | --- |
| WhatsApp | `wa.me` links with prefilled text, built from `site.json` |
| Phone | `tel:` links |
| Google Maps | Static map image (generated once and saved) + "Open in Google Maps" link to the place |
| Instagram | Link only at launch. A live feed widget adds weight and breaks often. Later option: 6 manually chosen posts |
| Google reviews | Shown as text from `reviews.json` (with permission), plus a link to the Google profile. No live review widget at launch |

---

## 5. SEO architecture (pre-build sheet)

| Item | Decision |
| --- | --- |
| URLs | As in 05-sitemap.md. Lowercase, hyphenated, trailing slash off |
| Titles and descriptions | Per page, from 06-content-blueprint.md |
| Headings | One H1 per page stating the topic. H2/H3 in order |
| Content minimums | 150+ words every page · 500+ on Home, Aitchison, About, Admissions · 1,500+ on the guide |
| Schema (JSON-LD) | `EducationalOrganization` + `LocalBusiness` (name, address, geo 31.5493167, 74.3553198, phone, hours, sameAs) · `WebSite` · `BreadcrumbList` on inner pages · `Person` (Hina Adeel) on About · `Course` on programme pages · `FAQPage` where FAQs show · `Article` on the guide. Content must match what is visible. **No AggregateRating** copied from Google (against Google's rules) |
| NAP | Name, address and phone identical on the site, schema, Google profile and `llms.txt` |
| Social sharing | Open Graph and Twitter tags per page; 1200×630 share image for Home, Aitchison and the guide |
| Files | `sitemap.xml` (final URLs only), `robots.txt` (allow search engines and chosen AI crawlers), `llms.txt` (short facts about Learning Inn) |
| Canonicals | Self-canonical on every page; one host (`https://` without or with `www`, decide D5), 301 for the other |
| Redirects | Old WordPress URLs (`/?page_id=5` and others) → closest new page, 301 |
| Language | `lang="en"`; Urdu later with `hreflang` |

---

## 6. Analytics

Slots for these are built into the page head from day one, so connecting them is a paste, not a rebuild.

| Tool | Purpose |
| --- | --- |
| Google Tag Manager | Holds the tags below |
| GA4 | Visits and events: `whatsapp_click`, `call_click`, `form_submit`, `directions_click`, `programme_view`, `faq_open` |
| Microsoft Clarity | Heatmaps and session recordings (mask form fields) |
| Google Search Console + Bing Webmaster | Search performance, sitemap submission |
| Google Business Profile | Website link with UTM tags (`?utm_source=google&utm_medium=organic&utm_campaign=gbp`) |
| Instagram bio | UTM-tagged link |

---

## 7. Hosting and deployment

| Item | Decision |
| --- | --- |
| Host | Vercel |
| Environments | Preview (every change, shareable link for client review) · Production |
| Domain | `learninginnhina.com` if the client still owns it (M12), otherwise a new domain (decision D5) |
| DNS | Point to Vercel; HTTPS automatic |
| Email | Unchanged. Do not touch MX records |
| Ownership | Domain and hosting accounts in the client's name, Maxxlab as team member (recommended) |

---

## 8. Security

- HTTPS only, HSTS.
- Headers: `Content-Security-Policy` (self + analytics hosts), `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `frame-ancestors 'none'`, `Permissions-Policy` (camera, mic, location off).
- Form: server-side validation, rate limiting, no personal data stored, API keys only in Vercel environment variables.
- No children's names or photos in the form. Photos on the site only with written consent.
- Dependencies kept minimal; automated update checks on GitHub.

---

## 9. Performance budget

| Metric | Target |
| --- | --- |
| Lighthouse mobile | 90+ (aim 95) on every page |
| Largest Contentful Paint | ≤ 2.5 s on 4G |
| Interaction to Next Paint | ≤ 200 ms |
| Cumulative Layout Shift | ≤ 0.1 |
| JavaScript per page | < 30 KB compressed |
| Page weight (Home) | < 1 MB including images |
| Fonts | 2 families, max 5 files, `swap`, preload the hero font |
| Images | AVIF/WebP, sized per breakpoint, lazy below the fold, hero preloaded |
| Video | None at launch. If added later: click-to-play with a still image |

---

## 10. Accessibility

WCAG 2.1 AA. Contrast checked (10). Keyboard access for every control. Focus visible. 44 px tap targets. Alt text on all images. Reduced motion respected. Forms with labels and text error messages. Tested with a screen reader (VoiceOver and TalkBack) before launch.

---

## 11. Technical decisions for approval

| # | Decision | Recommendation |
| --- | --- | --- |
| D1 | Framework | Astro, static |
| D2 | Host | Vercel |
| D3 | Who edits after launch | Maxxlab edits content files on request. Add a simple editor (for example Keystatic) later only if Hina wants to edit herself |
| D4 | Form delivery | Email via a Vercel function; CRM later |
| D5 | Domain | Keep learninginnhina.com if owned; choose `https://learninginnhina.com` without `www` |
