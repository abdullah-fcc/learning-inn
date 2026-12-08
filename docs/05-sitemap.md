# 05 · Sitemap and information architecture

**Status:** Draft for approval. **This is the main decision in this round.**

---

## 1. The sitemap in one line

**13 launch pages.** Aitchison Preparation is the hub, with its own parent guide. The other programmes sit under one Programmes section. Everything leads to Admissions and the diagnostic assessment.

---

## 2. Visual sitemap

```mermaid
flowchart TB
    H[Home<br/>/]
    H --> A[About · Meet Hina<br/>/about]
    H --> AP[Aitchison Preparation<br/>/aitchison-preparation]
    AP --> G[Aitchison admission guide<br/>/aitchison-preparation/admission-guide]
    H --> P[Programmes<br/>/programmes]
    P --> SR[School Readiness<br/>/programmes/school-readiness]
    P --> HW[Homework Help and Classes<br/>/programmes/homework-help]
    P --> OA[O and A Level<br/>/programmes/o-a-level]
    P --> EN[English and IELTS<br/>/programmes/english-ielts]
    P --> SC[Summer Camp<br/>/programmes/summer-camp]
    H --> R[Results and Reviews<br/>/reviews]
    H --> AD[Admissions<br/>/admissions]
    H --> C[Contact<br/>/contact]
    H -.footer.-> PR[Privacy and photo policy<br/>/privacy]
    classDef hub fill:#EAF4F5,stroke:#2A336E,stroke-width:2px,color:#161A33;
    classDef conv fill:#F4F9E4,stroke:#2A336E,color:#161A33;
    class AP hub;
    class AD conv;
```

Later (not at launch): `/guides` (parent articles), Urdu pages, `/programmes/tutoring` (only if home or online tutoring is confirmed), a second location page (only if DHA Phase 6 is confirmed).

---

## 3. Why each page exists (and what we combined)

| Page | Why it exists | Combined or left out |
| --- | --- | --- |
| Home | Answer "who, what, where, why trust" in one screen and route each visitor | — |
| About · Meet Hina | Hina is the main trust signal. She needs her own page | Team sits here, not on its own page, until there are 3+ named teachers |
| Aitchison Preparation | Main product and main search target | — |
| Aitchison admission guide | Biggest search opportunity. Shows expertise before the sale | Kept separate from the programme page so each page has one job (inform vs. enrol) |
| Programmes | Overview and "which programme fits my child?" finder | — |
| School Readiness | Brings families in at age 3–5 | — |
| Homework Help and Classes | Year-round income. Google description lists it | "Regular classes" merged in here |
| O and A Level | Separate audience (students) | O and A Level on one page until subject details arrive |
| English and IELTS | Separate audience (teens, young adults) | English courses and IELTS on one page |
| Summer Camp | Seasonal. Strong for warmth and new families | Under Programmes so it can be hidden out of season without breaking links |
| Results and Reviews | Proof deserves its own page | Results and reviews combined. Results only appear when verified (M3) |
| Admissions | Turns interest into a booked assessment | Fees info and the enquiry form live here, not on separate pages |
| Contact | Address, map, hours, WhatsApp | — |
| Privacy and photo policy | Parents need to know how children's photos and data are used | Terms page left out (no online payments or accounts) |
| FAQ | — | **No separate FAQ page.** A tabbed FAQ on Home plus 3–5 questions on each inner page. Revisit if the FAQ grows past 30 questions |
| Faculty / Team | — | Inside About for now |
| Blog | — | Later. The admission guide is the first "article" |

---

## 4. Page-by-page specification

Priority: **High** = must be right at launch. **Medium** = launch with what we have. **Low** = can be thin at launch.

### 4.1 Home — `/`
| | |
| --- | --- |
| Purpose | Earn trust in the first screen and send each visitor to the right page |
| Audience | All, mainly the Aitchison parent |
| Main intent | "Is this the right place for my child?" |
| Content needed | Headline, Hina portrait, rating, programmes, method, reviews, admission steps, FAQ, location |
| Sections | Announcement bar · Header · Hero · Trust row · Meet Hina · Programmes · How we prepare · Study and play · Results and reviews · Admission steps · FAQ (tabbed) · Visit us · Footer |
| Primary CTA | Book a diagnostic assessment (WhatsApp) |
| Secondary CTA | See the Aitchison programme |
| Assets | Hina portrait, 4–6 classroom and play photos, logo |
| Related pages | All |
| SEO intent | Brand + "Aitchison preparation Lahore" + "tuition centre Upper Mall" |
| Priority | High |

### 4.2 About · Meet Hina — `/about`
| | |
| --- | --- |
| Purpose | Prove who teaches and why that matters |
| Audience | Aitchison parent, the other parent |
| Main intent | "Who is Hina Adeel?" |
| Content needed | Hina's story, years at Aitchison (TBC), teaching approach, values, team (TBC), centre photos, history (TBC) |
| Sections | Intro hero · Hina's story · Experience at a glance (credentials block) · How she teaches · Faith · Hard work · Success · The team (TBC) · The centre · CTA band |
| Primary CTA | Book a diagnostic assessment |
| Secondary CTA | Read the Aitchison guide |
| Assets | Portrait, classroom photos, team photos |
| Related pages | Aitchison Preparation, Reviews |
| SEO intent | "Hina Adeel", "former Aitchison teacher tuition Lahore" |
| Priority | High |

### 4.3 Aitchison Preparation — `/aitchison-preparation`
| | |
| --- | --- |
| Purpose | Sell the main programme |
| Audience | Aitchison parent, returning family |
| Main intent | "What exactly do you offer for Aitchison, and how do I join?" |
| Content needed | Entry classes and ages (TBC), subjects (verified), mock tests, interview prep (TBC), batches, timings (verified for summer crash course), fees approach |
| Sections | Hero · Who it is for (entry class table) · What we cover (5 subject cards) · Mock tests and feedback · The year at a glance (timeline) · Batches and timings · Taught by Hina · Reviews · FAQ · CTA band |
| Primary CTA | Book a diagnostic assessment |
| Secondary CTA | Read the admission guide |
| Assets | Mock test photo, worksheets, Hina |
| Related pages | Guide, Admissions, About, Reviews |
| SEO intent | "aitchison entry test preparation lahore", "aitchison admission test preparation" |
| Priority | High |

### 4.4 Aitchison admission guide — `/aitchison-preparation/admission-guide`
| | |
| --- | --- |
| Purpose | Rank on Google and show expertise |
| Audience | Parents researching, returning families |
| Main intent | "How does Aitchison admission work?" |
| Content needed | Entry points and ages, test subjects and format, interview, month-by-month timeline, common mistakes. **All facts checked against aitchison.edu.pk and approved by Hina** |
| Sections | Title + byline + date · Summary box · Entry points table · What the test covers · The interview · Timeline · How to prepare at home · FAQ · CTA band |
| Primary CTA | Book a diagnostic assessment |
| Secondary CTA | Download the parent checklist (later) |
| Related pages | Aitchison Preparation, About |
| SEO intent | "aitchison admission test", "aitchison entrance test syllabus", "aitchison k1 / e2 test" |
| Priority | High (can launch a week after the main site if Hina needs time) |

### 4.5 Programmes — `/programmes`
| | |
| --- | --- |
| Purpose | Help each family find the right programme quickly |
| Audience | All |
| Main intent | "What do you offer for a child aged ___?" |
| Sections | Hero · Programme finder (age chips) · Programme cards · CTA band |
| Primary CTA | View programme |
| Secondary CTA | Ask on WhatsApp |
| SEO intent | "tuition centre Upper Mall Lahore" |
| Priority | Medium |

### 4.6 School Readiness — `/programmes/school-readiness`
| | |
| --- | --- |
| Purpose | Bring in 3–5 year olds |
| Audience | Careful first-timer |
| Main intent | "Will my child be happy and ready for school?" |
| Content needed | What children learn (verified: stories, phonics, numbers, creativity, worksheets), ages, days, times, group size (TBC) |
| Sections | Hero · What your child learns · A day at Learning Inn · Study and play · Next step: Aitchison prep · FAQ · CTA |
| Primary CTA | Book a visit / assessment |
| Secondary CTA | WhatsApp |
| SEO intent | "school readiness program Lahore", "preschool tuition Lahore" |
| Priority | Medium |

### 4.7 Homework Help and Classes — `/programmes/homework-help`
| | |
| --- | --- |
| Purpose | Year-round support |
| Audience | Parents of preschool to O Level children |
| Content needed | Classes covered (verified: preschool to O Level), days, times, group size (TBC) |
| Sections | Hero · Who it is for · How a session works · Timings · FAQ · CTA |
| Primary CTA | Ask on WhatsApp |
| SEO intent | "homework help Lahore", "tuition Upper Mall" |
| Priority | Medium |

### 4.8 O and A Level — `/programmes/o-a-level`
| | |
| --- | --- |
| Purpose | Serve older students |
| Audience | O/A Level students and parents |
| Content needed | Subjects, boards, teachers, timings (all TBC) |
| Sections | Hero · Subjects · How we teach · Timings · FAQ · CTA |
| Primary CTA | WhatsApp with subject |
| SEO intent | "O level tuition Upper Mall Lahore", "A level coaching near Gulberg" |
| Priority | Low (thin until details arrive) |

### 4.9 English and IELTS — `/programmes/english-ielts`
| | |
| --- | --- |
| Purpose | Serve teens and young adults; vocabulary and English for children |
| Content needed | Course levels, IELTS format, schedule (TBC) |
| Sections | Hero · English for children · IELTS · Timings · FAQ · CTA |
| Primary CTA | WhatsApp |
| SEO intent | "IELTS preparation Upper Mall", "English course for kids Lahore" |
| Priority | Low |

### 4.10 Summer Camp — `/programmes/summer-camp`
| | |
| --- | --- |
| Purpose | Seasonal enrolment and brand warmth |
| Content needed | 2027 dates, ages, fee (2026 verified; 2027 TBC) |
| Sections | Hero · What happens at camp · Ages, days, times, fee · Photos · FAQ · CTA |
| Primary CTA | Register on WhatsApp |
| Out of season | Shows "2027 dates coming soon" and a "Tell me when registration opens" WhatsApp message |
| SEO intent | "summer camp Lahore 2027" |
| Priority | Medium (seasonal) |

### 4.11 Results and Reviews — `/reviews`
| | |
| --- | --- |
| Purpose | Proof |
| Content needed | Google rating (verified), reviews with permission, results by year (TBC), video testimonials (later) |
| Sections | Hero with rating · Results by year (hidden until verified) · Parent reviews · "See all reviews on Google" · CTA |
| Primary CTA | Book a diagnostic assessment |
| Secondary CTA | Read reviews on Google |
| SEO intent | "Learning Inn reviews" |
| Priority | Medium |

### 4.12 Admissions — `/admissions`
| | |
| --- | --- |
| Purpose | Convert |
| Content needed | Steps (TBC detail), what the assessment is (TBC), fees approach (A4), documents (TBC), form |
| Sections | Hero · 4 steps (scroll stepper) · About the diagnostic assessment · Batches and timings · How fees work · Enquiry form · FAQ |
| Primary CTA | Book on WhatsApp |
| Secondary CTA | Submit the form |
| SEO intent | "Learning Inn admission" |
| Priority | High |

### 4.13 Contact — `/contact`
| | |
| --- | --- |
| Purpose | Make visiting and calling easy |
| Content needed | Address, map pin, phone, WhatsApp, email (TBC), hours (TBC), directions from Mall Road |
| Sections | Hero · Contact cards (WhatsApp, call, email) · Map + directions · Hours · Social links |
| Primary CTA | Get directions |
| Secondary CTA | WhatsApp |
| SEO intent | "Learning Inn Upper Mall", "tuition centre near Aitchison College" |
| Priority | High |

### 4.14 Privacy and photo policy — `/privacy`
Purpose: explain what the form collects, where WhatsApp messages go, and how children's photos are used with consent. Priority: Medium. Linked from the footer and the form.

### 4.15 Not found — `/404`
Friendly message, links to Home, Aitchison Preparation and WhatsApp.

---

## 5. Navigation

**Primary navigation (desktop):**
`About` · `Aitchison Prep` · `Programmes ▾` · `Reviews` · `Admissions` · `Contact` · **[Book assessment]** (pill) · WhatsApp icon

- Programmes opens a small dropdown (5 items). No mega menu: there are fewer than 8 pages under it.
- Phone number sits in the announcement bar on desktop.

**Mobile:**
Header: logo · WhatsApp icon · menu icon. Full-screen menu with large links and "Book assessment" at the bottom.
Sticky bottom action bar on every page: **WhatsApp** · **Call** · **Book assessment**.

**Footer navigation:**
- Programmes: Aitchison Preparation, School Readiness, Homework Help, O and A Level, English and IELTS, Summer Camp
- Learning Inn: About, Reviews, Admissions, Admission guide, Contact
- Visit: address, hours, map link, phone, WhatsApp, email
- Social: Instagram, Facebook (TBC)
- Legal: Privacy and photo policy
- Line: "Learning Inn is an independent centre and is not affiliated with Aitchison College."

---

## 6. Hierarchy, URLs and linking

| Rule | Decision |
| --- | --- |
| URL style | Short, lowercase, hyphenated, no dates, no query strings |
| Depth | Max 3 levels (`/aitchison-preparation/admission-guide`) |
| Breadcrumbs | On every inner page except Contact: `Home › Programmes › School Readiness`. Matching BreadcrumbList schema |
| Internal links | Every programme page links to Admissions and back to Programmes. The guide links to the Aitchison page and About. School Readiness links forward to Aitchison prep ("the next step"). Reviews links to Admissions |
| Old URLs | The old site used `?page_id=5` style URLs. All old URLs 301 to the closest new page (list once the domain is accessible) |
| Max clicks to convert | Every journey reaches "Book assessment" in 2 clicks or fewer (the CTA is on every page) |

---

## 7. Keyword ownership

Each search need has one owner page.

| Keyword group | Owner page |
| --- | --- |
| aitchison entry test preparation lahore · aitchison test prep academy · aitchison mock test | `/aitchison-preparation` |
| aitchison admission test · aitchison entrance test syllabus · aitchison k1 / k2 / e2 test · aitchison interview | `/aitchison-preparation/admission-guide` |
| former aitchison teacher tuition · Hina Adeel | `/about` |
| tuition centre upper mall lahore · academy near mall road · near Aitchison College | `/` and `/contact` |
| school readiness program lahore · preschool tuition lahore | `/programmes/school-readiness` |
| homework help lahore | `/programmes/homework-help` |
| o level tuition upper mall · a level coaching near gulberg | `/programmes/o-a-level` |
| ielts preparation upper mall · english course for kids lahore | `/programmes/english-ielts` |
| summer camp lahore 2027 | `/programmes/summer-camp` |
| Learning Inn reviews | `/reviews` |

Search volumes are not yet measured. Check in Google Keyword Planner before final copy.

---

## 8. Decisions for approval

1. Approve the 13 launch pages, or name pages to add or drop.
2. Approve **no separate FAQ page** at launch (FAQ on Home and each inner page).
3. Approve **Aitchison Preparation as a top-level page** rather than inside Programmes.
4. Approve putting **Results and Reviews together**, with results hidden until verified.
