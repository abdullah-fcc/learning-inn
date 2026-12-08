# 12 · Development plan

**Status:** Draft for approval
**Rule:** no production code until gates G1–G4 are passed.

---

## 1. Approval gates before code

| Gate | What is approved | Who | Status |
| --- | --- | --- | --- |
| G1 | Strategy (03), sitemap (05), content blueprint (06), journeys (07) | Rayyan | **Waiting** |
| G2 | Client facts confirmed (01, section 10) | Hina, via Rayyan | Waiting |
| G3 | Wireframes in Figma, Home V1 or V2 chosen | Rayyan, then Hina | Not started |
| G4 | Hi-fi Home (desktop + mobile) and 2 inner templates in Figma, visual direction (09) and design system (10) | Rayyan, then Hina | Not started |
| G5 | Assets received (02) | Rayyan | Deferred |

Build can start after G4. Real photos (G5) can be dropped in during milestone 6 or 9; until then labelled placeholders are used.

## 2. Design phase (before build)

| Step | Output | Depends on |
| --- | --- | --- |
| D-1 | Figma file set up: 01 Personas · 02 Competitors · 03 Palette · 04 Mood board · 05 Type + UI · 06 Navigation + sitemap · 07 Wireframes · 08 Home drafts · 09 Page drafts · 10 Flows · 11 Motion + FAQ · 12+ Pages | G1 |
| D-2 | Wireframes for 5 templates + Home V1 and V2 (1440 and 375) | D-1 |
| D-3 | Client review of V1 vs V2 | D-2 |
| D-4 | Hi-fi Home, Aitchison page, Admissions (desktop + mobile, light + dark) | D-3 |
| D-5 | Hi-fi of remaining pages, component library, motion notes | D-4 |
| D-6 | Optional clickable prototype for Hina | D-4 |

---

## 3. Build milestones

### M1 · Project setup and architecture
| | |
| --- | --- |
| Tasks | Repo, Astro project, folder structure (11), linting, Vercel project, preview deploys, `site.json` with verified contact data |
| Depends on | G4, D5 domain decision |
| Output | Empty site live on a preview link |
| Acceptance | Preview URL loads over HTTPS; build passes in CI |
| Tests | Build check, Lighthouse on blank page |

### M2 · Design tokens and global styles
| | |
| --- | --- |
| Tasks | `tokens.css` (light + dark), fonts self-hosted, base type, spacing, grid, focus styles, reduced motion |
| Depends on | M1 |
| Output | Style guide page (internal) showing all tokens |
| Acceptance | Matches Figma 05 page; contrast checks pass in both themes |
| Tests | Visual check against Figma, axe contrast check |

### M3 · Header, navigation, footer
| | |
| --- | --- |
| Tasks | Announcement bar, header, Programmes dropdown, mobile menu, sticky action bar, footer, breadcrumbs |
| Depends on | M2 |
| Output | Layout shared by all pages |
| Acceptance | Keyboard and screen-reader usable; sticky bar never covers content; WhatsApp and call links correct |
| Tests | Keyboard walk-through, 375/768/1024/1440 widths, iOS Safari and Android Chrome |

### M4 · Reusable components
| | |
| --- | --- |
| Tasks | Buttons, cards, chips, method card, review card + slider, stepper, FAQ tabs + accordion, CTA band, map block, credentials block, image placeholder, form fields |
| Depends on | M2 |
| Output | Component page with every state (default, hover, focus, active, disabled) |
| Acceptance | Each matches Figma; each works without JavaScript where possible (FAQ readable, slider scrollable) |
| Tests | Visual check, keyboard, reduced motion |

### M5 · Homepage
| | |
| --- | --- |
| Tasks | All 11 sections from 06, chosen version (V1 or V2), schema, meta |
| Depends on | M3, M4 |
| Output | Home on preview |
| Acceptance | Content matches 06 word for word (TBC items hidden or flagged); Lighthouse mobile 90+ |
| Tests | Content proofread against 01; links; Lighthouse; both themes |

### M6 · Internal pages
| | |
| --- | --- |
| Tasks | 5 templates; Aitchison, guide, About, Programmes + 5 programme pages, Reviews, Admissions, Contact, Privacy, 404 |
| Depends on | M5, confirmed content (G2) |
| Output | All 15 routes on preview |
| Acceptance | Every page has its H1, title, meta, CTA, breadcrumb; no empty sections; no invented facts |
| Tests | Fact check against 01; broken link scan |

### M7 · Forms and integrations
| | |
| --- | --- |
| Tasks | Enquiry form + `/api/enquiry`, email delivery, spam protection, WhatsApp prefilled links per page, static map, analytics slots (GTM, GA4, Clarity) |
| Depends on | M6, client email (TBC) |
| Output | Working enquiry flow |
| Acceptance | Test enquiry arrives by email within 1 minute; errors shown as in 07; WhatsApp opens with correct text on iOS, Android and desktop |
| Tests | 10 test submissions incl. bad input and spam; network failure test |

### M8 · Motion and interactions
| | |
| --- | --- |
| Tasks | Section reveals, link underlines, admission stepper, slider controls |
| Depends on | M5, M6 |
| Output | Motion as specified in 09 |
| Acceptance | Content visible with JS off; reduced motion turns all motion off; no layout shift |
| Tests | CLS check, reduced-motion check |

### M9 · Responsive optimisation and real assets
| | |
| --- | --- |
| Tasks | Drop in real photos and logo (G5), image sizes, cross-device fixes |
| Depends on | Assets |
| Output | Final visuals |
| Acceptance | No placeholders left; no horizontal scroll at 320 px; images under budget |
| Tests | Real devices: low-end Android, iPhone, laptop |

### M10 · SEO, performance and final QA
| | |
| --- | --- |
| Tasks | Schema validation, sitemap, robots, llms.txt, redirects, security headers, Search Console + Bing, GBP link update, full QA checklist (13) |
| Depends on | M1–M9 |
| Output | Launch-ready site + 13-qa-launch-checklist.md completed |
| Acceptance | Lighthouse 90+ mobile on all pages; Rich Results test passes; zero console errors; zero broken links; client sign-off |
| Tests | Full checklist |

---

## 4. Rough timeline (after G1)

| Week | Work |
| --- | --- |
| 1 | Client confirms facts (G2), Figma wireframes and V1/V2 (D-1 to D-3) |
| 2 | Hi-fi Home + 2 templates, client review (D-4, G4) |
| 3 | M1–M4 |
| 4 | M5–M6 |
| 5 | M7–M9, guide content with Hina |
| 6 | M10, launch |

Timeline depends on how fast facts and assets arrive.

## 5. After launch

- Day 1: submit sitemap, update Google profile and Instagram bio links.
- Day 30 and 90: Lighthouse, Search Console and enquiry review; adjust copy and FAQ.
- Seasonal: update announcement bar and Summer Camp page each spring.
