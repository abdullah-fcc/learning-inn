# 09 · Visual direction

**Status:** Draft for approval
**Direction name:** *The quiet prospectus* — a calm, editorial prep-school look with a warm, human face.

---

## 1. Visual personality

| Is | Is not |
| --- | --- |
| Calm, precise, warm | Loud, busy, salesy |
| A well-run prep school | A coaching academy flyer |
| Real children, real classroom | Cartoons, AI characters, stock photos |
| Confident type, lots of space | Many fonts, many colours |
| Friendly in small touches | Childish |

**Design philosophy:** say one thing per section, say it clearly, and let a real photo carry the feeling. The site should look as considered as the schools parents are aiming for, so the teaching feels considered too.

---

## 2. Inspiration map

Each section borrows one idea, then re-expresses it in Learning Inn's colours, type and shapes.

| Section | Reference | What we borrow | How we adapt it | Why it fits the persona |
| --- | --- | --- | --- | --- |
| Announcement bar | Legora | Thin bar with one news line | "2027 and 2028 batches · assessments open" | Aitchison parent sees the season at once, without a pop-up |
| Header | Sana Labs | Few links + one pill action | 6 links + "Book assessment" pill + WhatsApp icon | One obvious next step |
| Hero | Dragon School + Sana Labs | Real child/teacher photo; large regular-weight headline | Split hero: serif H1 left, Hina's portrait right | Teacher first, which is the main trust question |
| Trust row | Mathnasium | Google rating near the CTA | ★ 4.9 · 39 reviews directly under the button | Proof at the moment of decision |
| Meet Hina | Eton College | Quiet serif, one quote, lots of space | Short story + one line in Hina's words | Prestige through restraint |
| Programmes | Sana Labs product blocks + Coursera card anatomy | Name → one line → features → link | Age chip, name, one line, 3 ticks | Parents scan by age |
| How we prepare | Minerva model card | Three ideas joined by "+" | Foundations + Mock tests + Feedback | Makes the method concrete |
| Study and play | Eton masonry | Real-life photo collage | 6 photos, 2 sizes | First-timer judges the feeling |
| Reviews | Sana Labs testimonial + house review slider | One big quote, then a slider | Parent quote + slider of Google reviews | Comparer wants many voices |
| Admission steps | House scroll stepper + Mathnasium "how it works" | Numbered steps that fill as you scroll | Message → Assessment → Plan → Start | Removes fear of the process |
| Credentials (About) | House credentials block (maxxlab.tech) | Numbered cards with status chips | Aitchison College · Teaching career · Clubs | Precise, checkable claims |
| FAQ | House tabbed FAQ + Khan Academy | Categories as tabs | 5 tabs × 5 questions | Answers objections, helps AEO |
| CTA band | Dragon School | Full-width navy band, one button | "Start with a diagnostic assessment" | Last nudge |
| Footer | Dragon School | Navy, organised columns | Programmes, Learning Inn, Visit us, Follow | Easy to find the address |

**Signature idea (unique to Learning Inn):** the **"Faith · Hard work · Success"** line from the logo, set very large in the serif on the About page and in the footer, as the brand's own motto. No competitor has a values line this clear.

### Coherence check

| Rule | Decision |
| --- | --- |
| Base reference for layout rhythm | **Sana Labs** (centred chapters, one idea per section, generous space) |
| Base reference for type feel | **Eton College** (light serif headings, clean sans body) |
| Base reference for colour mood | **Dragon School** (navy with one warm note, real photos) |
| Grid | 12 columns, 1280 max, 24 px gutters |
| Type scale | One scale (see 10). Serif only for H1–H2 and the motto |
| Spacing rhythm | 8 px base. Sections 96–128 px apart on desktop, 64 px on mobile |
| Corner radius | 24 cards and panels · 16 images and inner boxes · 12 inputs · 999 pills |
| Line weight | 1 px borders everywhere, 1.5 px icons |
| Motion | Fade-and-rise only, plus one orchestrated moment (the admission stepper) |

If a borrowed section starts to look like its source, it is redrawn in our tokens until it doesn't.

---

## 3. Colour direction

**Decision:** keep the logo's colours, but change the amounts.

- **Base:** warm paper white and a navy-black ink. Navy is the brand's own neutral: it carries text, buttons and the footer.
- **One accent:** **teal**, the colour people already link with Learning Inn on Instagram. Used for links, icons, tinted section bands and small highlights. Under 10% of any screen.
- **Orange and lime stay inside the logo.** They are not used as UI colours. This keeps the house rule of one accent, and stops the site looking like the busy Instagram posters.

> This changes one point from the 1 Nov research report, which suggested orange as an accent. Reason: the house style allows one accent, and teal is the more recognisable brand colour. **Decision for approval.**

---

## 4. Typography direction

| Role | Font | Why |
| --- | --- | --- |
| Display (H1, H2, motto, big quotes) | **Fraunces**, weight 300–400 | A soft academic serif. Feels like a school prospectus. Rounded details echo the logo's "inn" |
| Body and interface | **Plus Jakarta Sans**, 400–600 | Clear at small sizes, friendly, works well on phones |
| Urdu (later) | Noto Nastaliq Urdu | Proper Nastaliq for Urdu readers |

Big serif headlines at regular weight (not bold), small uppercase labels, normal body. Both fonts are free on Google Fonts.

---

## 5. Photography and image treatment

| Rule | Detail |
| --- | --- |
| Subjects | Hina teaching · children reading and writing · a mock test in progress · worksheets · football · events |
| Light | Natural daylight, warm, no heavy filters |
| Crops | 4:5 for people · 3:2 for rooms · 1:1 in grids |
| Corners | 16 px radius |
| Children | Only with written consent. Without consent: hands, notebooks, backs of heads |
| Never | Stock photos of foreign classrooms, cartoon or AI characters, colour overlays on photos, text baked into images |
| Placeholder (until assets arrive) | Grey Mist boxes labelled with the photo needed, for example "Photo: Hina at the whiteboard, 4:5" |

Icons: simple line icons (1.5 px stroke) in navy. No icons in circles.

---

## 6. Layout and spacing

- Full-width calm blocks separated by a background change (paper ↔ mist) or a hairline.
- One idea per section. Max two actions per section.
- Reading text never wider than 680 px.
- Proof (reviews, results) always gets its own section, never a sidebar.

---

## 7. Motion and interaction

| Element | Behaviour |
| --- | --- |
| Sections | Fade and rise 16 px on scroll, 500 ms ease-out, once only. Content is fully visible if scripts fail |
| Links | Underline grows from left on hover, 200 ms |
| Buttons | Darken on hover, press down 1 px on click |
| Cards | Border turns teal on hover. No lift shadows |
| Orchestrated moment | **Admission stepper:** a ring fills step by step as you scroll through "Message → Assessment → Plan → Start". The only big motion on the site |
| Review slider | Arrow buttons and swipe. No auto-play |
| Reduced motion | All motion off; stepper shows all steps at once |

---

## 8. Light and dark mode

Both are designed. Dark mode uses a deep navy background (not black), lighter navy and teal tints for text and accents, and the same photos. Exact values are in 10-design-system.md.
