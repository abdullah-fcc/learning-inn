import type { Metadata, Viewport } from 'next';
import { Plus_Jakarta_Sans, Fredoka, Lilita_One, Chewy } from 'next/font/google';
import { SITE_URL, site, organizationSchema, websiteSchema } from '@/lib/site';
import { CurtainProvider } from '@/components/Curtain';
import { Header } from '@/components/site/Header';
import { Footer } from '@/components/site/Footer';
import './globals.css';

/* Fredoka carries the body and Lilita the display face. Both used to be loaded
   only on /variant/maxima; that design is now the site, so they load once here
   for every page and the chrome below is shared rather than repeated per page. */
const fredoka = Fredoka({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-fredoka',
  display: 'swap',
});

const lilita = Lilita_One({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-lilita',
  display: 'swap',
});

/* The cloud word only — see .mx-cloudy in globals.css.
   
   Chewy rather than Lilita, which is condensed with flat terminals and
   outlined at 227px reads as a stencil. Chewy's letters are irregular puffy
   bubbles, which is the shape we are after.
   
   And rather than Baloo 2, which was the first attempt: Baloo builds its
   glyphs from overlapping contours that are never boolean-merged, so
   `-webkit-text-stroke` draws the hidden seams and the K, E and 2 all came
   out with lines through them. Sniglet and Bubblegum Sans have the same
   problem in the O. Checked all of them stroked, side by side, before
   picking. */
const chewy = Chewy({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-chewy',
  display: 'swap',
});

/* Still here because globals.css falls back to it (--font-display/--font-body)
   and a few tokens outside the mx namespace reference it. */
const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-jakarta',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Aitchison Preparation in Lahore · Learning Inn, Upper Mall',
    template: '%s · Learning Inn',
  },
  description: site.description,
  openGraph: { type: 'website', siteName: site.name, locale: 'en_PK' },
  twitter: { card: 'summary_large_image' },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: '#FFF8E8',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${fredoka.variable} ${lilita.variable} ${chewy.variable} ${jakarta.variable}`}>
      <body className="mx bg-mx-cream text-mx-ink">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify([organizationSchema, websiteSchema]) }}
        />
        <CurtainProvider>
          <Header />
          {children}
          <Footer />
        </CurtainProvider>
      </body>
    </html>
  );
}
