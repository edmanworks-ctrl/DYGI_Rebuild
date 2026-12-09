import Link from 'next/link';

/**
 * Footer per build-kit comp: deep-navy surface, mark logo, four-column link
 * grid (Programs / For schools / Hub · Drive / Locations / Events / News · App /
 * Team / Sponsors / Volunteer · Privacy / Terms / Accessibility / Safeguarding),
 * and the organisation line.
 */
const columns = [
  [
    { href: '/programs', label: 'Programs' },
    { href: '/programs/academies', label: 'Academies' },
    { href: '/for-schools', label: 'For schools' },
    { href: '/dygi-hub', label: 'DYGI Hub' },
  ],
  [
    { href: '/dygi-drive', label: 'DYGI Drive' },
    { href: '/locations', label: 'Locations' },
    { href: '/events', label: 'Events' },
    { href: '/newsletter', label: 'News' },
  ],
  [
    { href: '/app', label: 'DYGI App' },
    { href: '/dygi-team', label: 'Team' },
    { href: '/get-involved', label: 'Sponsors' },
    { href: '/volunteer', label: 'Volunteer' },
  ],
  [
    { href: '/privacy', label: 'Privacy' },
    { href: '/terms', label: 'Terms' },
    { href: '/accessibility', label: 'Accessibility' },
    { href: '/safeguarding', label: 'Safeguarding' },
  ],
];

export function SiteFooter() {
  return (
    <footer className="bg-deep pb-24 pt-14 lg:pb-10">
      <div className="mx-auto flex max-w-[1296px] flex-wrap items-start justify-between gap-10 px-5 lg:px-[clamp(20px,5vw,72px)] mb-10">
        <Link href="/" aria-label="DYGI home">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/logo-mark-inverted.svg" alt="DYGI" className="logo-on-dark w-24" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/logo-mark.svg" alt="DYGI" className="logo-on-light w-24" />
        </Link>

        <nav
          aria-label="Footer"
          className="grid grid-cols-2 gap-x-12 gap-y-3 text-[15px] sm:grid-cols-4"
        >
          {columns.map((column, index) => (
            <div key={index} className="space-y-3">
              {column.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="block text-ink/80 transition-colors hover:text-accent-ink"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          ))}
        </nav>
      </div>

      <div className="mx-auto max-w-[1296px] px-5 lg:px-[clamp(20px,5vw,72px)]">
        <p className="text-[13px] text-muted">
          © {new Date().getFullYear()} Disinvested Youth Gaming Initiative
        </p>
      </div>
    </footer>
  );
}

