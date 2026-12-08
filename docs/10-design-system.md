# 10 · Design system

**Status:** Draft for approval
All text and background pairs below were checked for contrast (WCAG 2.1 AA: 4.5:1 for normal text, 3:1 for large text and UI parts).

---

## 1. Colour tokens

| Token | Light | Dark | Use | Contrast (light / dark) |
| --- | --- | --- | --- | --- |
| `--bg` | #FAF8F4 (Paper) | #11142A | Page background | — |
| `--surface` | #FFFFFF | #192038 | Cards, forms | — |
| `--surface-tint` | #EAF4F5 (Mist) | #16303A | Alternate bands, image placeholders | — |
| `--ink` | #161A33 | #EEF0F7 | Body text, headings | 16.1 / 15.9 on bg |
| `--ink-muted` | #5B6078 | #A6ABC4 | Captions, meta | 5.8 / 8.0 on bg |
| `--brand` | #2A336E (Inn Navy) | #B8C0F5 | Primary buttons, footer, H1 option | 11.0 / 10.3 on bg |
| `--brand-hover` | #1F2756 | #CDD3F8 | Button hover | 13.4 on bg |
| `--on-brand` | #FFFFFF | #11142A | Text on primary buttons | 11.7 / 10.3 |
| `--accent` | #246A73 (Deep Teal) | #7CC6CC | Links, icons, active tab, focus ring | 5.9 on bg, 5.5 on mist / 9.3 |
| `--accent-soft` | #5AA9B2 (Inn Teal) | #5AA9B2 | Large shapes, stepper ring, decorative lines only. Never text | decorative |
| `--line` | #E4E2DC | #2C3352 | Borders, dividers | — |
| `--error` | #B42318 | #F2A097 | Form errors | 6.6 / 8.9 |
| `--success` | #2F6B3A | #8FD19E | Form success | — |
| `--whatsapp` | #25D366 | #25D366 | WhatsApp icon only | icon only |

**Logo colours (logo only, not UI):** Navy #2A336E · Teal #5AA9B2 · Orange about #D9702F · Lime about #C9E26F. Exact values to confirm from the vector logo.

**Accent proportion:** teal (accent + accent-soft + mist bands) stays under 10% of any screen, not counting mist backgrounds.

---

## 2. Typography

Fonts: **Fraunces** (display), **Plus Jakarta Sans** (body and UI). Fallbacks: `Georgia, "Times New Roman", serif` and `system-ui, -apple-system, "Segoe UI", sans-serif`. Loaded with `font-display: swap`, only the weights listed.

| Style | Font · weight | Desktop size / line | Mobile size / line | Letter-spacing |
| --- | --- | --- | --- | --- |
| Display | Fraunces 300 | 72 / 1.05 | 40 / 1.1 | −1% |
| H1 | Fraunces 400 | 56 / 1.1 | 36 / 1.15 | −1% |
| H2 | Fraunces 400 | 40 / 1.15 | 28 / 1.2 | −0.5% |
| H3 | Plus Jakarta Sans 600 | 24 / 1.3 | 20 / 1.3 | 0 |
| H4 / card title | Plus Jakarta Sans 600 | 18 / 1.4 | 17 / 1.4 | 0 |
| Body large | Plus Jakarta Sans 400 | 20 / 1.55 | 18 / 1.55 | 0 |
| Body | Plus Jakarta Sans 400 | 17 / 1.6 | 16 / 1.6 | 0 |
| Small | Plus Jakarta Sans 500 | 14 / 1.5 | 14 / 1.5 | 0 |
| Eyebrow | Plus Jakarta Sans 600, uppercase | 13 / 1.4 | 12 / 1.4 | +8% |
| Button | Plus Jakarta Sans 600 | 16 | 16 | 0 |
| Motto | Fraunces 300 italic | 96 / 1.0 | 48 / 1.05 | −1.5% |

Headings use `text-wrap: balance`. Numbers in tables use tabular figures.

---

## 3. Spacing, grid and layout

| Token | Value |
| --- | --- |
| Spacing scale | 4 · 8 · 12 · 16 · 24 · 32 · 48 · 64 · 96 · 128 |
| Section padding | 128 desktop · 96 tablet · 64 mobile (top and bottom) |
| Container max width | 1280 px |
| Reading width | 680 px |
| Grid | 12 columns, 24 px gutters (desktop) · 8 columns, 20 px (tablet) · 4 columns, 16 px (mobile) |
| Side margin | max(16 px, safe area) on mobile · 32 px tablet · auto-centred desktop |
| Breakpoints | 375 · 768 · 1024 · 1440 |

## 4. Shape and depth

| Token | Value | Used on |
| --- | --- | --- |
| `--radius-lg` | 24 px | Cards, panels, CTA band, map |
| `--radius-md` | 16 px | Images, inner boxes, review cards |
| `--radius-sm` | 12 px | Inputs, selects |
| `--radius-pill` | 999 px | Buttons, chips, tabs |
| Border | 1 px `--line` | All cards and inputs |
| Shadow | None on cards. Floating items only (sticky bar, menu, dropdown): `0 8px 24px rgba(22,26,51,.08)` |

---

## 5. Components

Every interactive component has five states: default · hover · focus (2 px `--accent` outline, 2 px offset) · active (pressed) · disabled (40% opacity, no pointer).

| Component | Spec |
| --- | --- |
| **Primary button** | Pill, 48 px tall, 24 px side padding, `--brand` fill, `--on-brand` text. Hover `--brand-hover`. Active: 1 px down. Full width on mobile |
| **Secondary button** | Pill, 48 px, 1.5 px `--brand` border, transparent fill |
| **Text link** | `--accent`, underline grows on hover, arrow "→" for "read more" links |
| **WhatsApp button** | White pill, 1 px border, green WhatsApp icon, label "WhatsApp us" |
| **Announcement bar** | 40 px, `--brand` background, `--on-brand` text, one link. Editable text |
| **Header** | 80 px desktop / 64 px mobile, `--bg`, sticky, hairline border after scroll |
| **Dropdown (Programmes)** | `--surface`, radius 16, shadow, 5 links with one-line descriptions |
| **Mobile menu** | Full screen, `--bg`, links 24 px, CTA pinned at bottom, close button 44 px |
| **Sticky action bar (mobile)** | 3 equal buttons (WhatsApp · Call · Book), 56 px + safe-area padding, `--surface`, top hairline |
| **Programme card** | `--surface`, radius 24, 24–32 px padding, image (radius 16) on top, age chip, H4, one line, 3 ticks, link. Hover: border `--accent` |
| **Age chip** | Pill, 28 px tall, `--surface-tint` fill, `--ink` text, 13 px |
| **Method card** | 3 columns inside one radius-24 panel, separated by large "+" in `--accent-soft` |
| **Review card** | `--surface`, radius 16, 5 stars, quote 17 px, name and month in `--ink-muted`, "Google review" label |
| **Big quote** | Fraunces 32/40, `--ink`, name below in Small |
| **Credentials card** | Number (01, 02…), status chip (Teacher · Founder · In charge), title, one line |
| **Stepper** | 4 steps, ring in `--accent-soft`, active step label `--ink`, others `--ink-muted` |
| **Stats (results)** | Fraunces 56 number, Small label, source and year under each. Only verified figures |
| **Form field** | 48 px tall, radius 12, label above (14 px, 600), 1 px `--line`, focus: 2 px `--accent` ring and `--surface-tint` fill. Error: `--error` border + message below with icon |
| **Select** | Native select styled as a field (best on phones) |
| **Checkbox** | 20 px box, radius 6, `--brand` when ticked, label to the right, whole row tappable |
| **Tabs (FAQ)** | Pills in a row; active `--brand` fill. On mobile becomes a select + accordion |
| **Accordion** | Full-width rows, 1 px dividers, plus/minus icon, 64 px min row height, `aria-expanded` |
| **Breadcrumb** | Small, `--ink-muted`, "›" separator, current page not linked |
| **CTA band** | `--brand` background, radius 24 inside the container, H2 in `--on-brand`, white pill button |
| **Footer** | `--brand` background (light mode) / `--surface` (dark), 4 columns → 1 on mobile, motto in Fraunces |
| **Map block** | Static image, radius 24, "Open in Google Maps" button over the bottom-left corner |
| **Image placeholder** | `--surface-tint` box at the final ratio, centred label of the photo needed |

## 6. Reusable sections

| Section | Pages |
| --- | --- |
| Page hero (split / centred) | All |
| Programme cards row | Home, Programmes |
| Method card | Home, Aitchison |
| Photo grid | Home, School Readiness, About, Summer Camp |
| Review slider | Home, Aitchison, Reviews |
| Admission stepper | Home, Admissions |
| Tabbed FAQ / page FAQ | Home / every inner page |
| CTA band | Every page except Contact |
| Visit us | Home, Contact |

## 7. Motion tokens

| Token | Value |
| --- | --- |
| `--ease-out` | cubic-bezier(.2,.7,.2,1) |
| `--dur-fast` | 200 ms (hover, links) |
| `--dur-base` | 500 ms (section reveal) |
| `--rise` | 16 px |
| Reduced motion | All durations 0; reveals disabled |

## 8. CSS token starter (for the build)

```css
:root{
  --bg:#FAF8F4; --surface:#FFFFFF; --surface-tint:#EAF4F5;
  --ink:#161A33; --ink-muted:#5B6078;
  --brand:#2A336E; --brand-hover:#1F2756; --on-brand:#FFFFFF;
  --accent:#246A73; --accent-soft:#5AA9B2; --line:#E4E2DC;
  --error:#B42318; --success:#2F6B3A;
  --font-display:"Fraunces", Georgia, "Times New Roman", serif;
  --font-body:"Plus Jakarta Sans", system-ui, -apple-system, "Segoe UI", sans-serif;
  --radius-lg:24px; --radius-md:16px; --radius-sm:12px; --radius-pill:999px;
  --container:1280px; --reading:680px;
}
@media (prefers-color-scheme: dark){ :root:not([data-theme="light"]){
  --bg:#11142A; --surface:#192038; --surface-tint:#16303A;
  --ink:#EEF0F7; --ink-muted:#A6ABC4;
  --brand:#B8C0F5; --brand-hover:#CDD3F8; --on-brand:#11142A;
  --accent:#7CC6CC; --line:#2C3352; --error:#F2A097; --success:#8FD19E;
  color-scheme:dark;
}}
```
