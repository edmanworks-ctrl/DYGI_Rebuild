import Link from 'next/link';
import { SiteSearch } from '@/components/SiteSearch';

/**
 * FR-09: a real not-found route with search and top links.
 * Styled in the build-kit language: Tektur eyebrow, Anton heading, cut links.
 */
const topLinks = [
  { href: '/', label: 'Home' },
  { href: '/dygi-drive', label: 'DYGI Drive' },
  { href: '/for-schools', label: 'For schools' },
  { href: '/store', label: 'Store' },
  { href: '/events', label: 'Events' },
  { href: '/contact-dygi', label: 'Contact' },
  { href: '/donate', label: 'Donate' },
];

export default function NotFound() {
  return (
    <section className="mx-auto max-w-3xl px-5 py-24">
      <p className="font-label text-[15px] uppercase tracking-[0.18em] text-accent-ink">404</p>
      <h1 className="mt-3 font-display text-4xl uppercase leading-[0.95] lg:text-5xl">
        We couldn’t find that page
      </h1>
      <p className="mt-4 text-lg leading-relaxed text-ink/75">
        It may have moved or the link may be out of date. Try a search, or jump to one of the pages
        below.
      </p>

      <div className="mt-8">
        <SiteSearch />
      </div>

      <nav
        aria-label="Top links"
        className="mt-10 flex flex-wrap gap-x-6 gap-y-3 font-label text-sm uppercase tracking-[0.06em]"
      >
        {topLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="text-accent-ink hover:text-accent-hover"
          >
            {link.label}
          </Link>
        ))}
      </nav>
    </section>
  );
}

