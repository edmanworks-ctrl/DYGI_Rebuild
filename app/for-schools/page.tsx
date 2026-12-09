import type { Metadata } from 'next';
import Link from 'next/link';
import { PageHeader } from '@/components/PageHeader';
import { CtaBand } from '@/components/CtaBand';

export const metadata: Metadata = {
  title: 'For schools',
  description:
    'Every DYGI program, packaged for a school — the DYGI Drive, academies, bootcamps, and the Tech Hub. Bring gaming, technology, and career pathways to your students.',
  alternates: { canonical: '/for-schools' },
};

const programs = [
  {
    name: 'DYGI Drive',
    body: 'A mobile gaming lab that comes to your campus — one-day events, fairs, and field days.',
    href: '/dygi-drive',
    cta: 'See the Drive',
  },
  {
    name: 'DYGI Academy',
    body: 'A multi-week program run in your space, built around the games students already love.',
    href: '/programs/academies',
    cta: 'See Academies',
  },
  {
    name: 'Bootcamps',
    body: 'Focused intensives that take a skill from zero to demonstrable in a short window.',
    href: '/programs/bootcamps',
    cta: 'See bootcamps',
  },
  {
    name: 'Tech Hub',
    body: 'Our flagship space at YWCA St. Paul, with Velocity — game, simulation, and trades rooms.',
    href: '/dygi-hub',
    cta: 'Tour the Hub',
  },
];

const steps = [
  {
    title: 'Tell us your goals',
    body: 'Grade levels, headcount, dates, and what you want students to walk away with.',
  },
  {
    title: 'We design the session',
    body: 'We match a program to the room, the schedule, and the curriculum goal.',
  },
  {
    title: 'We show up ready',
    body: 'Staff, equipment, and setup arrive with us. You provide the room and the young people.',
  },
];

export default function ForSchoolsPage() {
  return (
    <>
      <PageHeader
        eyebrow="For schools"
        title="Every DYGI program, packaged for your school"
        intro="From a single-day mobile lab to a term-long academy, we bring gaming, technology, and career pathways to where your students already are."
      >
        <Link
          href="/contact-dygi/business"
          className="cut bg-accent px-6 py-3.5 font-label text-base font-bold uppercase tracking-[0.06em] text-[#0B0B0C] transition-colors hover:bg-accent-hover"
        >
          Start a conversation
        </Link>
        <Link
          href="/programs"
          className="cut border border-[#2C5A73] px-6 py-3.5 font-label text-base font-bold uppercase tracking-[0.06em] text-on-dark transition-colors hover:border-accent"
        >
          See all programs
        </Link>
      </PageHeader>

      <section className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="font-display text-2xl uppercase">What we bring to a school</h2>
        <ul className="mt-6 grid gap-5 sm:grid-cols-2">
          {programs.map((program) => (
            <li key={program.name} className="cut flex flex-col border border-line bg-panel p-6">
              <h3 className="font-display text-xl uppercase leading-none">{program.name}</h3>
              <p className="mt-2 text-sm text-muted">{program.body}</p>
              <Link
                href={program.href}
                className="mt-auto pt-4 font-label text-sm uppercase tracking-[0.06em] text-accent-ink hover:text-accent-hover"
              >
                {program.cta} →
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="border-y border-line bg-line/20">
        <div className="mx-auto max-w-6xl px-4 py-16">
          <h2 className="font-display text-2xl uppercase">How it works</h2>
          <ol className="mt-6 grid gap-6 sm:grid-cols-3">
            {steps.map((step, index) => (
              <li key={step.title} className="cut border border-line bg-canvas p-6">
                <p className="font-label text-xs uppercase tracking-[0.08em] text-accent-ink">
                  Step {index + 1}
                </p>
                <h3 className="mt-2 font-display text-lg uppercase">{step.title}</h3>
                <p className="mt-2 text-sm text-muted">{step.body}</p>
              </li>
            ))}
          </ol>
          <p className="mt-8 max-w-2xl text-sm text-muted">
            Partnerships run through the Minneapolis Foundation, so contributions are tax-deductible
            and documented.
          </p>
        </div>
      </section>

      <CtaBand
        title="Start with a conversation"
        body="Tell us your grade levels, headcount, and dates — we will shape a program around them."
        primaryHref="/contact-dygi/business"
        primaryLabel="Contact us"
        secondaryHref="/dygi-drive"
        secondaryLabel="See the Drive"
      />
    </>
  );
}
