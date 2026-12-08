# 08 · Wireframe specification

**Status:** Draft for approval
**What this is:** low-fidelity layouts that fix section order, hierarchy and CTA placement. No colours, fonts or animation yet.
**Next step after approval:** these become real wireframes in Figma (one frame per template, Home at 1440 and 375 wide), then the two Home drafts (V1 and V2) go to Hina for comments.

Grid: 12 columns, max width 1280 px, 24 px gutters on desktop. 4 columns, 16 px side margins on mobile. Breakpoints: 375 · 768 · 1024 · 1440.

Legend: `[IMG]` image · `[BTN]` primary button · `(link)` text link · `▤` card · `TBC` content still needed.

---

## 1. Two Home directions to choose from

Same goal, same content, same CTA. Different structure.

| | **V1 · The Mentor** (recommended) | **V2 · The Pathway** |
| --- | --- | --- |
| Leads with | Hina, the teacher | The child's age journey |
| Hero | Split: headline left, Hina portrait right | Full-width classroom photo, centred headline |
| Section 2 | Meet Hina | Age pathway (3–5 → 4–13 → 11–16 → 16+) |
| Suits best | The Aitchison parent comparing centres | Families with younger children; multiple programmes |
| Risk | Depends on a strong portrait of Hina | Weakens the "former Aitchison teacher" message |
| Prediction | Higher assessment bookings from Aitchison searches | More enquiries across programmes, fewer Aitchison-specific |

---

## 2. Home · V1 · Desktop (1440)

```
┌──────────────────────────────────────────────────────────────────────────────┐
│ Aitchison 2027 & 2028 batches · Diagnostic assessments open (Book →)   ☎ 0345 │  announcement 40px
├──────────────────────────────────────────────────────────────────────────────┤
│ [LOGO]     About  Aitchison Prep  Programmes▾  Reviews  Admissions  Contact  │
│                                                   [BTN Book assessment] (WA) │  header 80px, sticky
├──────────────────────────────────────────────────────────────────────────────┤
│  eyebrow: AITCHISON PREPARATION · UPPER MALL       ┌──────────────────────┐  │
│  H1  Aitchison preparation, led by a               │                      │  │
│      former Aitchison teacher.                     │   [IMG] Hina in the  │  │
│  Sub (2 lines)                                     │   classroom  4:5     │  │
│  [BTN Book a diagnostic assessment] (See programme)│                      │  │
│  ★ 4.9 Google · 39 reviews                         └──────────────────────┘  │  hero, cols 1–7 / 8–12
├──────────────────────────────────────────────────────────────────────────────┤
│  ★4.9 · 39 reviews  |  TBC years teaching  |  Upper Mall, Lahore  |  Ages 3–O │  trust row
├──────────────────────────────────────────────────────────────────────────────┤
│  H2 Meet Hina Adeel                                ┌────────────┐            │
│  3–4 lines story (TBC)                             │ [IMG]      │            │
│  "Quote from Hina" (TBC)                           │ teaching   │            │
│  (Read Hina's story →)                             └────────────┘            │
├──────────────────────────────────────────────────────────────────────────────┤
│  H2 Programmes for ages 3 to O Level                                         │
│  ┌─────────────────────────────┐ ┌──────────────┐ ┌──────────────┐           │
│  │ ▤ AITCHISON PREPARATION     │ │ ▤ School     │ │ ▤ Homework   │           │
│  │ [IMG] chip: Ages 4–13 TBC   │ │   Readiness  │ │   Help       │           │
│  │ 3 ticks · (View programme)  │ │              │ │              │           │
│  └─────────────────────────────┘ └──────────────┘ └──────────────┘           │
│  O and A Level →   English and IELTS →   Summer Camp →                       │
├──────────────────────────────────────────────────────────────────────────────┤
│  H2 How we prepare your child                                                │
│  ┌──────────────┐  +  ┌──────────────┐  +  ┌──────────────┐                  │
│  │ Foundations  │     │ Mock tests   │     │ Feedback     │                  │
│  └──────────────┘     └──────────────┘     └──────────────┘                  │
├──────────────────────────────────────────────────────────────────────────────┤
│  H2 Study and play, side by side                                             │
│  [IMG][IMG  ][IMG]                                                           │
│  [IMG  ][IMG][IMG ]   (Follow on Instagram →)                                │
├──────────────────────────────────────────────────────────────────────────────┤
│  H2 What parents say                                                         │
│  "Large quote …" — Parent name, month                                        │
│  ‹ ▤ review  ▤ review  ▤ review ›          (Read all on Google →)            │
│  [Results by year — hidden until verified]                                   │
├──────────────────────────────────────────────────────────────────────────────┤
│  H2 How to join                                                              │
│  ①───────②───────③───────④   Message · Assessment · Plan · Start             │
│  [BTN Book a diagnostic assessment]                                          │
├──────────────────────────────────────────────────────────────────────────────┤
│  H2 Questions parents ask                                                    │
│  [Aitchison] [Getting started] [Classes] [Fees] [The centre]                 │
│  + question …                                                                │
│  + question …                                                                │
├──────────────────────────────────────────────────────────────────────────────┤
│  H2 Visit us on Upper Mall          ┌─────────────────────────┐              │
│  Address · Hours TBC                │ [static map]            │              │
│  (Get directions) (WhatsApp)        └─────────────────────────┘              │
├──────────────────────────────────────────────────────────────────────────────┤
│ ███ Start with a diagnostic assessment.   [BTN Book on WhatsApp]         ███ │  dark band
├──────────────────────────────────────────────────────────────────────────────┤
│ [LOGO] Faith · Hard work · Success                                           │
│ Programmes | Learning Inn | Visit us | Follow                                │
│ © 2026 · Not affiliated with Aitchison College · Privacy                     │  footer
└──────────────────────────────────────────────────────────────────────────────┘
```

**Dev notes:** H1 once. H2 per section. Word target 600–800. One primary CTA per screen height. Hero image `fetchpriority="high"`, others lazy.

## 3. Home · V1 · Mobile (375)

```
┌─────────────────────────┐
│ 2027 batches open  →    │
│ [LOGO]        (WA)  ☰   │
├─────────────────────────┤
│ AITCHISON PREPARATION   │
│ H1 Aitchison            │
│ preparation, led by a   │
│ former Aitchison        │
│ teacher.                │
│ Sub (3 lines)           │
│ [IMG Hina 4:5]          │
│ [BTN Book assessment  ] │  full width
│ (See the programme)     │
│ ★ 4.9 · 39 reviews      │
├─────────────────────────┤
│ Meet Hina (text, photo) │
├─────────────────────────┤
│ Programmes              │
│ ▤▤▤ swipe →             │
├─────────────────────────┤
│ How we prepare (stacked)│
│ Study and play (2-col)  │
│ Reviews (swipe)         │
│ How to join (vertical)  │
│ FAQ (accordion)         │
│ Visit us                │
│ CTA band · Footer       │
├─────────────────────────┤
│ [WA] [Call] [Book]      │  sticky action bar
└─────────────────────────┘
```

## 4. Home · V2 · Desktop (summary)

```
┌──────────────────────────────────────────────────────────────┐
│ header (transparent over photo)                              │
│ [FULL-WIDTH IMG classroom]                                   │
│        H1 From first letters to Aitchison and beyond.        │
│        [BTN Find your child's programme]   ★ 4.9             │
├──────────────────────────────────────────────────────────────┤
│ Age pathway:  ●3–5 ───── ●4–13 ───── ●11–16 ───── ●16+        │
│               Readiness  Aitchison   O Level     A Level/IELTS│
├──────────────────────────────────────────────────────────────┤
│ Spotlight: Aitchison Preparation (panel, subjects, batches)  │
│ Meet the teacher (compact card)                              │
│ Study + play (two images)                                    │
│ Reviews slider · Summer Camp teaser (seasonal)               │
│ Enquiry form + map · Footer                                  │
└──────────────────────────────────────────────────────────────┘
```

---

## 5. Inner page templates

Five templates cover all 13 pages.

| Template | Used by |
| --- | --- |
| T1 Programme | Aitchison Preparation, School Readiness, Homework Help, O and A Level, English and IELTS, Summer Camp |
| T2 Article | Aitchison admission guide, Privacy |
| T3 Profile | About |
| T4 Conversion | Admissions |
| T5 Utility | Programmes, Reviews, Contact, 404 |

### T1 · Programme (example: Aitchison Preparation)

```
┌──────────────────────────────────────────────────────────────┐
│ Breadcrumb: Home › Aitchison Preparation                     │
│ eyebrow · H1 · sub (2 lines)               [IMG 4:3]          │
│ [BTN Book assessment] (Read the guide)                       │
├──────────────────────────────────────────────────────────────┤
│ H2 Which class is your child applying for?                   │
│ ┌ table: entry class | age | what we prepare (TBC) ┐          │
├──────────────────────────────────────────────────────────────┤
│ H2 Five areas    ▤ English ▤ Urdu ▤ Maths ▤ IQ ▤ Strategy    │
├──────────────────────────────────────────────────────────────┤
│ H2 Practice that feels real   text | [IMG mock test]         │
├──────────────────────────────────────────────────────────────┤
│ H2 The year at a glance  ●───●───●───●───●───●               │
├──────────────────────────────────────────────────────────────┤
│ H2 Batches and timings   table                               │
│ Taught by Hina (compact card) · Reviews (2–3) · FAQ (5)      │
│ ███ CTA band ███                                             │
└──────────────────────────────────────────────────────────────┘
```
Sections that a programme does not need (for example the entry-class table) are switched off, not left empty. Word target: 500+ (Aitchison), 300+ (others).

### T2 · Article (Admission guide)

```
┌──────────────────────────────────────────────┐
│ Breadcrumb                                   │
│ H1 (serif, large)                            │
│ By Hina Adeel · Updated DATE · 8 min read    │
│ ┌ Summary box: 4 bullets ┐                   │
│ ┌ Contents (sticky on desktop, left) ┐       │
│ Body 680px reading width                     │
│  H2 / H3 / tables / numbered steps           │
│ ┌ Inline CTA card after section 3 ┐          │
│ FAQ (5) · CTA band                           │
└──────────────────────────────────────────────┘
```

### T3 · Profile (About)

```
┌──────────────────────────────────────────────────────────────┐
│ H1 Meet Hina Adeel · sub              [IMG portrait, large]  │
│ Her story (680px column)                                     │
│ Credentials block: ①▤ ②▤ ③▤ with status chips               │
│ How she teaches: 3 points                                    │
│ FAITH · HARD WORK · SUCCESS (large type, 3 columns)          │
│ Team (hidden until supplied) · The centre (photo grid)       │
│ CTA band                                                     │
└──────────────────────────────────────────────────────────────┘
```

### T4 · Conversion (Admissions)

```
┌──────────────────────────────────────────────────────────────┐
│ H1 Admissions · sub                                          │
│ Scroll stepper: ① Message → ② Assessment → ③ Plan → ④ Start  │
│ About the diagnostic assessment (text + what you receive)    │
│ Batches and timings (table) · How fees work (text)           │
│ ┌ Enquiry form (left 7 cols) ┐ ┌ Or WhatsApp us (right) ┐    │
│ FAQ (5)                                                      │
└──────────────────────────────────────────────────────────────┘
```

### T5 · Utility (Contact)

```
┌──────────────────────────────────────────────────────────────┐
│ H1 Contact and visit                                         │
│ ▤ WhatsApp   ▤ Call   ▤ Email (TBC)                          │
│ [static map, full width]  (Open in Google Maps)              │
│ Address · Directions from Mall Road · Hours table (TBC)      │
│ Instagram · Facebook                                         │
└──────────────────────────────────────────────────────────────┘
```

---

## 6. Responsive behaviour

| Element | Desktop | Tablet (768) | Mobile (375) |
| --- | --- | --- | --- |
| Hero | 2 columns | 2 columns, image smaller | Stacked, text first |
| Programme cards | 1 large + 2 | 2 per row | Horizontal swipe |
| Method card | 3 across with "+" | 3 across | Stacked with "+" between |
| Photo grid | Masonry, 3 columns | 2 columns | 2 columns |
| Stepper | Horizontal | Horizontal | Vertical |
| FAQ | Tabs | Tabs | Accordion with a category select |
| Tables | Full | Full | Scroll inside their own container |
| Nav | Full links | Full links (smaller) | Menu icon + sticky action bar |
