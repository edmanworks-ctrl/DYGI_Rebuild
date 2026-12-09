/**
 * Public route index. Mirrors spec/design.md §2.
 * Used by the sitemap generator and the 404 page search.
 */
export type SiteRoute = {
  href: string;
  label: string;
};

export const publicRoutes: SiteRoute[] = [
  { href: '/', label: 'Home' },
  { href: '/programs', label: 'Programs' },
  { href: '/programs/academies', label: 'Programs — Academies' },
  { href: '/programs/bootcamps', label: 'Programs — Bootcamps' },
  { href: '/programs/online', label: 'Programs — Online' },
  { href: '/for-schools', label: 'For schools' },
  { href: '/locations', label: 'Locations' },
  { href: '/dygi-drive', label: 'DYGI Drive — the mobile lab' },
  { href: '/dygi-hub', label: 'DYGI Hub — the Tech Hub tour' },
  { href: '/store', label: 'Store' },
  { href: '/app', label: 'DYGI App' },
  { href: '/about-dygi', label: 'About DYGI' },
  { href: '/dygi-team', label: 'DYGI Team' },
  { href: '/get-involved', label: 'Sponsors and partners' },
  { href: '/volunteer', label: 'Volunteer and internships' },
  { href: '/partner', label: 'Partner with us' },
  { href: '/newsletter', label: 'News and updates' },
  { href: '/events', label: 'Events' },
  { href: '/donate', label: 'Donate' },
  { href: '/contact-dygi', label: 'Contact us' },
  { href: '/contact-dygi/business', label: 'Business & partnerships' },
  { href: '/contact-dygi/enroll', label: 'Youth & family signup' },
  { href: '/privacy', label: 'Privacy policy' },
  { href: '/terms', label: 'Terms and booking policy' },
  { href: '/accessibility', label: 'Accessibility' },
  { href: '/safeguarding', label: 'Child safeguarding' },
];
