# Superseded — the first design

Nothing in `src/app` imports anything in this folder.

These are the sections of Learning Inn's **first** design: the teal-and-coral
system with `Section`, `H2`, `IconBadge` and the sticky mobile bar. The client
chose the second design (what was `/variant/maxima`) on 3 December 2026, and
that is now the whole site — see `src/components/site/`.

Also superseded, in the folder above this one:

- `SiteHeader.tsx`, `SiteFooter.tsx` — replaced by `site/Header.tsx` and
  `site/Footer.tsx`, which the root layout renders for every page.
- `StickyBar.tsx` — the mobile call bar. Removed because it cropped the hero
  card and carried the other design's tokens; the CTA it held is in the header
  at every width now.
- `PageShell.tsx` / `PagePlan` — the plain scaffold the thirteen inner pages
  used while their design was pending. All thirteen are built now.
- `ui.tsx` — the first design's primitives. `ArrowLink` was the last thing the
  live tree still used from it and has moved into `site/ui.tsx`.

They are kept rather than deleted only because this repository has no commits
yet, so a deletion could not be undone. Once the first commit exists, this
folder and the four files listed above can go — and should, because Tailwind
scans them and ships their classes in the stylesheet.
