import type { Metadata } from 'next';
import Link from 'next/link';
import { PageHeader } from '@/components/PageHeader';
import { CtaBand } from '@/components/CtaBand';
import { driveBookingHref } from '@/lib/site';

export const metadata: Metadata = {
  title: 'DYGI Drive',
  description:
    'The DYGI Drive is a truck with gaming PCs and instructors that comes to you — a mobile gaming and tech lab for schools, community events, and celebrations across the Twin Cities.',
  alternates: { canonical: '/dygi-drive' },
};

const bookIsExternal = driveBookingHref.startsWith('http');

const proof = [
  'Minnesota State Fair',
  'North Community YMCA',
  'Phyllis Wheatley',
  'Sanneh Foundation',
];

export default function DrivePage() {
  return (
    <>
      <PageHeader
        eyebrow="DYGI Drive"
        title="The gaming lab that comes to you"
        intro="A branded mobile gaming and tech lab for schools, community days, and celebrations across the Twin Cities."
      >
        {bookIsExternal ? (
          <a
            href={driveBookingHref}
            target="_blank"
            rel="noreferrer"
            className="cut bg-accent px-6 py-3.5 font-label text-base font-bold uppercase tracking-[0.06em] text-[#0B0B0C] transition-colors hover:bg-accent-hover"
          >
            Book a party
          </a>
        ) : (
          <Link
            href={driveBookingHref}
            className="cut bg-accent px-6 py-3.5 font-label text-base font-bold uppercase tracking-[0.06em] text-[#0B0B0C] transition-colors hover:bg-accent-hover"
          >
            Book a party
          </Link>
        )}
        <Link
          href="/for-schools"
          className="cut border border-[#2C5A73] px-6 py-3.5 font-label text-base font-bold uppercase tracking-[0.06em] text-on-dark transition-colors hover:border-accent"
        >
          Bring it to your school
        </Link>
      </PageHeader>

      <section className="mx-auto max-w-[1296px] px-5 pt-12 lg:px-[clamp(20px,5vw,72px)]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/drive/drive-01.jpg"
          alt="Students playing at the gaming stations inside the DYGI Drive"
          className="cut aspect-video w-full object-cover"
        />
      </section>

      <section aria-labelledby="why" className="mx-auto max-w-6xl px-4 py-16">
        <h2 id="why" className="font-display text-2xl uppercase">
          Why it exists
        </h2>
        <p className="mt-3 max-w-2xl text-muted">
          Not every family can get to a program, so we take the program to them — a fully fitted
          esports bus that rolls into schools and community spaces across the Twin Cities.
        </p>

        <h2 className="mt-12 font-display text-2xl uppercase">The proof</h2>
        <ul className="mt-4 flex flex-wrap gap-3">
          {proof.map((place) => (
            <li
              key={place}
              className="cut border border-line px-4 py-2 font-label text-sm uppercase tracking-[0.06em] text-ink"
            >
              {place}
            </li>
          ))}
        </ul>

        {bookIsExternal ? (
          <p className="mt-10 max-w-2xl text-sm text-muted">
            Pricing, open dates, what&rsquo;s included, and booking live on the{' '}
            <a
              href={driveBookingHref}
              target="_blank"
              rel="noreferrer"
              className="font-semibold text-link underline"
            >
              DYGI Drive site
            </a>
            . For a class, club, or full school, see{' '}
            <Link href="/for-schools" className="font-semibold text-link underline">
              For schools
            </Link>
            .
          </p>
        ) : (
          <p className="mt-10 max-w-2xl text-sm text-muted">
            Pricing, open dates, and booking are moving to our own Drive site.{' '}
            <Link href={driveBookingHref} className="font-semibold text-link underline">
              Send an inquiry
            </Link>{' '}
            and we&rsquo;ll help today. For a class, club, or full school, see{' '}
            <Link href="/for-schools" className="font-semibold text-link underline">
              For schools
            </Link>
            .
          </p>
        )}
      </section>

      <CtaBand
        title="Bring the Drive to your community"
        body="Book a party for a celebration, or plan a school visit with our team."
        primaryHref={driveBookingHref}
        primaryLabel="Book a party"
        secondaryHref="/for-schools"
        secondaryLabel="For schools"
      />
    </>
  );
}
