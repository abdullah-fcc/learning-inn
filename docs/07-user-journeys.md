# 07 · User journeys and UX architecture

**Status:** Draft for approval
**Rule:** every journey reaches "Book a diagnostic assessment" (or its WhatsApp equivalent) in **2 clicks or fewer** from any page, because the action is in the header, the sticky mobile bar and every page's closing band.

---

## 1. Journeys

### J1 · The Aitchison parent, from Google

| | |
| --- | --- |
| Entry point | Google search "aitchison entry test preparation lahore" |
| Objective | Find a credible centre and understand the next step |
| Pages | Aitchison Preparation → (About) → Admissions or WhatsApp |
| Key interactions | Entry-class table, subject cards, review cards, WhatsApp CTA |
| Friction | Entry classes not listed (M2) · no fees (M9) · teacher years unclear (M1) |
| Conversion | Prefilled WhatsApp: diagnostic assessment |
| Success | Parent sends a WhatsApp message naming class and age |

```mermaid
flowchart LR
    A[Google: aitchison test prep lahore] -->|clicks result| B[Aitchison Preparation]
    B -->|checks entry class table| C{Right class?}
    C -->|yes| D[Reads mock test + reviews]
    C -->|unsure| E[Admission guide]
    E -->|back to programme| D
    D -->|wants to know the teacher| F[About · Meet Hina]
    D -->|ready| G[WhatsApp: book assessment]
    F -->|ready| G
```

### J2 · The Instagram follower

| | |
| --- | --- |
| Entry point | Link in Instagram bio |
| Objective | Get the details behind a post (batch, camp, timings) |
| Pages | Home → programme page → WhatsApp |
| Key interactions | Announcement bar, programme cards |
| Friction | The bio link must go to a page that matches the latest post (set link per season) |
| Conversion | WhatsApp |
| Success | Message sent within one visit |

### J3 · The careful first-timer (School Readiness)

| | |
| --- | --- |
| Entry point | Word of mouth, then Google "Learning Inn Upper Mall" |
| Objective | See the space and judge the feeling |
| Pages | Home → Study and play → School Readiness → Contact |
| Key interactions | Photo grid, daily routine, map, "Visit the centre" |
| Friction | No real photos yet (assets deferred) · hours missing (M4) |
| Conversion | Get directions or WhatsApp to arrange a visit |
| Success | Parent visits the centre |

```mermaid
flowchart LR
    A[Hears from another parent] -->|searches name| B[Home]
    B -->|scrolls| C[Study and play photos]
    C -->|clicks programme card| D[School Readiness]
    D -->|wants to see it| E[Contact]
    E -->|taps| F[Get directions]
    E -->|taps| G[WhatsApp: arrange a visit]
```

### J4 · The comparer

| | |
| --- | --- |
| Entry point | Has 2–3 centres open in tabs |
| Objective | Decide which is most credible |
| Pages | Home → Reviews → About → Admissions |
| Key interactions | Rating, review slider, credentials block, "How fees work" |
| Friction | If fees and results are hidden, competitors with published numbers look more open |
| Conversion | Form or WhatsApp |
| Success | Chooses Learning Inn for the assessment |

### J5 · The returning family (later entry class)

| | |
| --- | --- |
| Entry point | Search "aitchison e2 test" or "aitchison admission test" |
| Objective | Plan a second attempt |
| Pages | Admission guide → Aitchison Preparation → WhatsApp |
| Friction | Guide must say clearly which entry points exist |
| Success | Books an assessment for the next entry point |

### J6 · The O/A Level or IELTS student

| | |
| --- | --- |
| Entry point | Search "o level tuition upper mall" or a friend's link |
| Objective | Find subject, schedule, fee |
| Pages | O and A Level (or English and IELTS) → WhatsApp |
| Friction | Pages are thin until M7 and M8 arrive. Keep the WhatsApp message easy ("I'm looking for ___") |
| Success | WhatsApp message naming the subject |

### J7 · Ready to visit or call

| | |
| --- | --- |
| Entry point | Google Maps profile → website, or any page footer |
| Pages | Contact |
| Interactions | Tap-to-call, WhatsApp, "Open in Google Maps" |
| Success | Call or directions opened |

---

## 2. Interaction rules

### Mobile navigation
- Header: logo, WhatsApp icon, menu icon. Height 64 px. Sticky, with a thin border after scrolling.
- Menu opens full screen (slides down, 250 ms). Large links (24 px), Programmes expands in place. "Book assessment" button pinned at the bottom. Closes on link tap or Escape.
- Sticky bottom bar on every page: WhatsApp · Call · Book assessment (48 px tall, safe-area aware). Hidden while the menu is open and while the form keyboard is open.

### WhatsApp
- Every WhatsApp link uses `https://wa.me/923454450900?text=…` with a page-specific prefilled message (see 03, section 9). Number `TBC (M11)`.
- Opens in a new tab on desktop (WhatsApp Web) and the app on mobile.
- The number is also shown as text, so parents can copy it if WhatsApp does not open.
- Each tap fires a GA4 event `whatsapp_click` with `page` and `programme`.

### Call
- `tel:+923454450900` on mobile. On desktop, the number is shown as text with a copy button.

### Enquiry form (Admissions)
| Field | Type | Rule | Error message |
| --- | --- | --- | --- |
| Parent's name | Text | Required, 2+ letters | "Please enter your name." |
| WhatsApp number | Tel | Required. Pakistani format 03XX XXXXXXX or +92 | "Please enter a mobile number, for example 0345 1234567." |
| Child's age | Select (3–18, "Adult") | Required | "Please choose your child's age." |
| Programme | Select | Required. Pre-selected when arriving from a programme page | "Please choose a programme." |
| Message | Textarea | Optional, 500 characters max | — |
| Consent | Checkbox | Required | "Please tick the box so we can contact you." |

- Validate on blur and on submit. Errors appear under the field in text, not only in colour. Focus moves to the first error.
- No child's name, school or photo is collected.
- Spam: hidden honeypot field + time check. No CAPTCHA unless spam appears.

### States
| State | Behaviour |
| --- | --- |
| Loading (form submit) | Button shows "Sending…" and is disabled |
| Success | Message replaces the form: "Thank you. We'll message you on WhatsApp within `TBC` hours. You can also message us now →" |
| Error (network) | "Your message didn't send. Please try again, or message us on WhatsApp at 0345 4450900." Form keeps what was typed |
| Empty: results not supplied | Results section is not shown at all (no empty boxes) |
| Empty: summer camp out of season | "2027 dates coming soon" + "Tell me when registration opens" |
| Empty: team not supplied | Team section hidden |
| 404 | "We couldn't find that page." Links to Home, Aitchison Preparation, WhatsApp |

### Google Maps
- Contact page shows a **static map image** with a pin and an "Open in Google Maps" button. No embedded map on load (faster, no third-party cookies). Optional: load the live embed only when a visitor taps "Show interactive map".

### Accessibility (WCAG 2.1 AA)
- Text contrast 4.5:1 or more (palette checked in 10-design-system.md).
- All tap targets 44 × 44 px or larger.
- Visible focus ring (2 px orange outline) on every link, button and field.
- Pinch zoom allowed. No text in images.
- All photos have alt text describing what is happening, never the child's name.
- Motion respects `prefers-reduced-motion`.
- Tabs and accordions are keyboard operable and use the correct ARIA roles.
- Page language set to `en`; Urdu pages later get `lang="ur"` and `dir="rtl"`.

---

## 3. Journey check

| Journey | Clicks to conversion | Passes 2-click rule |
| --- | --- | --- |
| J1 Aitchison parent | 1 (CTA on landing page) | Yes |
| J2 Instagram | 1–2 | Yes |
| J3 First-timer | 2 | Yes |
| J4 Comparer | 1 (CTA on each page) | Yes |
| J5 Returning family | 1 | Yes |
| J6 Student | 1 | Yes |
| J7 Visit or call | 1 | Yes |
