/**
 * Single source of truth for the public site URL.
 * Never hardcode a domain in components — the future dygi.com migration
 * (see spec/domain-strategy) must be a config change only.
 */
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? 'https://www.dygi.org').replace(
  /\/+$/,
  '',
);

export const siteName = 'DYGI';

/** Public-facing name. Pending the 501(c)(3) letter — see spec/day0-signoff.md #3. */
export const publicName =
  process.env.NEXT_PUBLIC_PUBLIC_NAME ?? 'Disinvested Youth Gaming Initiative';

/** Legal name shown in the footer. Same pending input as above. */
export const legalName = process.env.NEXT_PUBLIC_LEGAL_NAME ?? publicName;

/**
 * DYGI Drive has its own site (portfolio map, 2026-12-07): booking, price, dates,
 * and payment live there, and dygi.org links across to it. The commercial URL is
 * still open — see spec/portfolio-map.md ("Still open" #3) and decisions.md D-08.
 * TBD — confirm the domain with Hal/Steven before the Drive site launches.
 */
export const DRIVE_SITE_URL = (
  process.env.NEXT_PUBLIC_DRIVE_SITE_URL ?? 'https://drive.dygi.org'
).replace(/\/+$/, '');

/**
 * Flip to true only once drive.dygi.org is actually live. Until then the Drive
 * teaser's "Book a party" CTA must never dead-end, so it routes to the on-site
 * inquiry instead of an unresolved subdomain.
 */
export const driveSiteLive = process.env.NEXT_PUBLIC_DRIVE_SITE_LIVE === 'true';

/** Where "Book a party" points today: the Drive site once live, else a working inquiry. */
export const driveBookingHref = driveSiteLive ? DRIVE_SITE_URL : '/contact-dygi/business';
