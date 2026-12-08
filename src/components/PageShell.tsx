import Link from 'next/link';
import { site, waLink, telLink, waMessages } from '@/lib/site';

/**
 * Deliberately plain scaffold. The visual design is on hold pending new
 * direction, so this exists only to make the routes real and navigable.
 * Replace wholesale once the design lands — nothing here is a design decision.
 */

const nav = [
  { href: '/about', label: 'About' },
  { href: '/aitchison-preparation', label: 'Aitchison Prep' },
  { href: '/programmes', label: 'Programmes' },
  { href: '/reviews', label: 'Reviews' },
  { href: '/admissions', label: 'Admissions' },
  { href: '/contact', label: 'Contact' },
];

export function PageShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="border-b border-[var(--color-line)]">
        <div className="mx-auto flex max-w-[var(--container-site)] flex-wrap items-center gap-x-6 gap-y-2 px-4 py-4">
          <Link href="/" className="font-semibold tracking-tight">
            Learning Inn
          </Link>
          <nav className="flex flex-wrap gap-x-5 gap-y-1 text-sm text-[var(--color-ink-muted)]">
            {nav.map((item) => (
              <Link key={item.href} href={item.href} className="hover:text-[var(--color-accent)]">
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </header>

      <main className="flex-1">{children}</main>

      <footer className="mt-16 border-t border-[var(--color-line)]">
        <div className="mx-auto max-w-[var(--container-site)] px-4 py-8 text-sm text-[var(--color-ink-muted)]">
          <p>
            {site.address.full} ·{' '}
            <a href={telLink} className="underline">{site.phone.display}</a> ·{' '}
            <a href={waLink(waMessages.general)} target="_blank" rel="noopener" className="underline">
              WhatsApp
            </a>
          </p>
          <p className="mt-2">
            © {new Date().getFullYear()} Learning Inn. {site.disclaimer}
          </p>
        </div>
      </footer>
    </div>
  );
}

export function PagePlan({
  h1,
  intro,
  sections,
  blockedBy = [],
}: {
  h1: string;
  intro: string;
  sections: string[];
  blockedBy?: string[];
}) {
  return (
    <PageShell>
      <div className="mx-auto max-w-[var(--container-site)] px-4 py-12">
        <p className="text-xs font-semibold uppercase tracking-widest text-[var(--color-accent)]">
          Route live · design pending
        </p>
        <h1 className="mt-3 font-[family-name:var(--font-display)] text-4xl font-normal">{h1}</h1>
        <p className="mt-4 max-w-[54ch] text-lg text-[var(--color-ink-muted)]">{intro}</p>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <section className="rounded-[var(--radius-lg)] border border-[var(--color-line)] p-6">
            <h2 className="font-semibold">Sections planned for this page</h2>
            <ul className="mt-4 space-y-2 text-sm text-[var(--color-ink-muted)]">
              {sections.map((s) => (
                <li key={s}>· {s}</li>
              ))}
            </ul>
          </section>

          {blockedBy.length > 0 && (
            <section className="rounded-[var(--radius-lg)] border border-[var(--color-line)] bg-[var(--color-surface-tint)] p-6">
              <h2 className="font-semibold">Waiting on the client</h2>
              <ul className="mt-4 space-y-2 text-sm text-[var(--color-ink-muted)]">
                {blockedBy.map((b) => (
                  <li key={b}>· {b}</li>
                ))}
              </ul>
            </section>
          )}
        </div>
      </div>
    </PageShell>
  );
}
