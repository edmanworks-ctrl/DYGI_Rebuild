import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { YouTubeFacade } from '@/components/YouTubeFacade';
import { getHomeData } from '@/lib/sanity/queries';

export const metadata: Metadata = {
  title: 'Same game. Brighter futures.',
  description:
    'DYGI turns the games young people love into real skills in coding, game design, AI and technology. Book the DYGI Drive, find a program, or support the work.',
  alternates: { canonical: '/' },
};

export const revalidate = 300;

const audiences = [
  {
    n: '01',
    label: 'Families',
    title: 'Find a program near you',
    body: 'Mentorship, technology and gamified learning that leads somewhere real.',
    href: '/programs',
  },
  {
    n: '02',
    label: 'Students',
    title: 'Level up your skills',
    body: 'Three free online programs in the DYGI app, plus academies at partner sites.',
    href: '/programs/online',
  },
  {
    n: '03',
    label: 'Partners & donors',
    title: 'Invest in what is next',
    body: 'Sponsor the Drive, host an academy, or back the next generation of tech leaders.',
    href: '/get-involved',
  },
];

const videos = [
  { id: '_72nMPDgbeI', title: 'DYGI, Introducing Us', len: '2:29' },
  { id: 'zEWTglRQLQw', title: 'DYGI Mobile App', len: '1:24' },
  { id: '6qhAHrY6HcE', title: 'DYGI Fair Video', len: '1:04' },
  { id: 'zZxWpPwO_VY', title: 'North Community YMCA DYGI Event 2026', len: '1:31' },
  { id: 'LAVqcUdByxI', title: 'Phyllis Wheatley Event 2026', len: '1:23' },
];

const team = [
  { name: 'Hal Reynolds', role: 'Founder & CEO', full: '/team/hal-full.jpg', head: '/team/hal-head.jpg' },
  { name: 'Dan White', role: 'Co-Founder & Board of Advisors', full: '/team/dan-full.jpg', head: '/team/dan-head.jpg' },
  {
    name: 'Lauren Reynolds',
    role: 'Sr. VP Partnerships & Employer Services',
    full: '/team/lauren-full.jpg',
    head: '/team/lauren-head.jpg',
  },
  {
    name: 'Rayna Taylor',
    role: 'Director of Marketing & Digital Content Design',
    full: '/team/rayna-head-2.jpg',
    head: '/team/rayna-head.jpg',
  },
  { name: 'David Le', role: 'Events Director', full: '/team/david-full.jpg', head: '/team/david-head.jpg' },
  { name: 'Brandon Lutz', role: 'Operations Manager', full: '/team/brandon-full.jpg', head: '/team/brandon-head.jpg' },
  {
    name: 'Lenny Silbernagle',
    role: 'Deployment Manager',
    full: '/team/lenny-full.jpg',
    head: '/team/lenny-head.jpg',
  },
];

const places = [
  { name: 'Little Earth Boys & Girls Club', addr: '2495 18th Ave S, Minneapolis', tag: 'DYGI Academy' },
  { name: 'YWCA St. Paul', addr: '375 Selby Ave, St. Paul', tag: 'DYGI Hub · coming soon' },
  { name: 'Jerry Gamble Boys & Girls Club', addr: 'Address to confirm', tag: 'DYGI Academy' },
];

const partners = [
  { src: '/partners/jerry-gamble.svg', alt: 'Jerry Gamble Boys and Girls Club' },
  { src: '/partners/phillis-wheatley.svg', alt: 'Phillis Wheatley' },
  { src: '/partners/sanneh-foundation.svg', alt: 'Sanneh Foundation' },
  { src: '/partners/jk-movement.svg', alt: 'The JK Movement' },
];

const sponsorNames = [
  'Delta Dental',
  'Land O’Lakes',
  'Minneapolis Foundation',
  'Minnesota Twins',
  'Comcast',
  'NBA Foundation',
  'Greater Twin Cities United Way',
  'Mortenson',
];

const tiers = [
  { name: 'Power-Up', price: '$2,500', style: 'bg-white text-[#0B0B0C]' },
  { name: 'Skill Builder', price: '$5,000', style: 'bg-white text-[#0B0B0C]' },
  { name: 'Innovation', price: '$7,500', style: 'bg-panel text-ink' },
  { name: 'Title', price: '$10,000', style: 'bg-accent text-[#0B0B0C]' },
];

export default async function HomePage() {
  const { showMetrics, metrics } = await getHomeData();

  return (
    <>
      {/* HERO — full-screen intro reel, muted loop, poster first */}
      <section className="relative flex min-h-[620px] items-end overflow-hidden text-on-dark lg:min-h-[760px]">
        <video
          className="absolute inset-0 h-full w-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          poster="/video/hero-poster.jpg"
          aria-hidden="true"
        >
          <source src="/video/hero-loop.webm" type="video/webm" />
          <source src="/video/hero-loop.mp4" type="video/mp4" />
        </video>
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(90deg,rgba(11,11,12,0.94)_0%,rgba(11,11,12,0.6)_48%,rgba(11,11,12,0.1)_100%)]"
        />
        <div className="relative mx-auto w-full max-w-[1296px] px-5 pb-16 lg:px-[clamp(20px,5vw,72px)] lg:pb-24">
          <p className="font-label text-[13px] uppercase tracking-[0.18em] text-accent lg:text-[15px]">
            Disinvested Youth Gaming Initiative
          </p>
          <h1 className="mt-4 max-w-[820px] font-display text-[56px] uppercase leading-[0.95] sm:text-[72px] lg:text-[clamp(56px,8vw,112px)]">
            Same game.
            <br />
            <span className="text-accent">Brighter futures.</span>
          </h1>
          <p className="mt-6 max-w-[560px] text-lg leading-relaxed text-on-dark/80 lg:text-xl">
            We turn the games young people already love into real skills in coding, game design, AI
            and technology.
          </p>
          <div className="mt-9 flex flex-wrap gap-4">
            <Link
              href="/dygi-drive"
              className="cut bg-accent px-7 py-4 font-label text-[15px] font-bold uppercase tracking-[0.06em] text-[#0B0B0C] transition-colors hover:bg-accent-hover"
            >
              Book the DYGI Drive
            </Link>
            <Link
              href="/programs"
              className="cut border border-[#2C5A73] bg-panel px-7 py-4 font-label text-[15px] font-bold uppercase tracking-[0.06em] text-ink transition-colors hover:border-accent"
            >
              Find a program
            </Link>
          </div>
        </div>
      </section>

      {/* WHO IT'S FOR — 01 / 02 / 03 */}
      <section
        aria-label="Who DYGI is for"
        className="reveal mx-auto grid max-w-[1296px] border-b border-line px-5 py-14 sm:grid-cols-3 lg:px-[clamp(20px,5vw,72px)] lg:py-24"
      >
        {audiences.map((a, index) => (
          <Link
            key={a.n}
            href={a.href}
            className={`block py-6 ${
              index < audiences.length - 1 ? 'border-b border-line sm:border-b-0 sm:border-r' : ''
            } sm:px-8 ${index === 0 ? 'sm:pl-0' : ''} ${
              index === audiences.length - 1 ? 'sm:pr-0' : ''
            }`}
          >
            <span className="font-label text-[15px] uppercase tracking-[0.08em] text-accent-ink">
              {a.n} / {a.label}
            </span>
            <h2 className="mt-3 font-display text-3xl uppercase leading-none lg:text-[40px]">
              {a.title}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-ink/70">{a.body}</p>
          </Link>
        ))}
      </section>

      {/* IMPACT — numbers render only when verified (FR-16) */}
      <section
        aria-label="Impact"
        className="reveal mx-auto flex max-w-[1296px] flex-wrap items-stretch gap-12 px-5 py-16 lg:px-[clamp(20px,5vw,72px)] lg:py-24"
      >
        <div className="min-w-0 flex-1 basis-[420px] border-t-2 border-accent">
          <div className="grid grid-cols-3">
            {(showMetrics && metrics.length > 0
              ? metrics.map((m) => ({ key: m._id, value: m.value, label: m.label }))
              : [
                  { key: 'youth', value: '[#]', label: 'youth in DYGI programs' },
                  { key: 'certs', value: '[#]', label: 'tech certifications earned' },
                  { key: 'sites', value: '[#]', label: 'partner sites' },
                ]
            ).map((m, index) => (
              <div
                key={m.key}
                className={`pt-7 ${index > 0 ? 'border-l border-line pl-5' : 'pr-5'}`}
              >
                <p className="font-display text-5xl leading-none text-accent-ink lg:text-[72px] uppercase">
                  {m.value}
                </p>
                <p className="mt-2 text-[15px] leading-relaxed text-ink/80">{m.label}</p>
              </div>
            ))}
          </div>
          {showMetrics ? null : (
            <p className="mt-6 font-label text-xs uppercase tracking-[0.08em] text-muted">
              Shown only once Hal verifies each number
            </p>
          )}
        </div>

        <figure className="cut min-w-0 flex-1 basis-[420px] bg-panel p-9">
          <span
            aria-hidden="true"
            className="float-right font-display text-[120px] leading-[0.6] text-accent/35 uppercase"
          >
            ”
          </span>
          <blockquote className="font-display text-2xl uppercase leading-[1.15] lg:text-[32px]">
            A young person’s own words about what DYGI changed for them.
          </blockquote>
          <figcaption className="mt-6 flex items-center gap-4">
            <span className="h-12 w-12 shrink-0 rounded-full bg-accent" aria-hidden="true" />
            <span>
              <span className="block font-semibold">First name, age</span>
              <span className="text-sm text-ink/70">DYGI Academy, site</span>
            </span>
          </figcaption>
        </figure>
      </section>

      {/* DYGI DRIVE — orange band with truck + interior */}
      <section id="drive" className="bg-accent px-5 py-20 text-[#0B0B0C] lg:px-[clamp(20px,5vw,72px)] lg:py-24">
        <div className="mx-auto flex max-w-[1296px] flex-wrap items-center gap-14">
          <div className="relative min-w-0 flex-1 basis-[520px]">
            <Image
              src="/drive/drive-01.jpg"
              alt="Students playing at the gaming stations inside the DYGI Drive"
              width={2400}
              height={1783}
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="cut block aspect-video w-full object-cover"
            />
            <Image
              src="/drive/drive-02.jpg"
              alt="Inside the Drive: gaming chairs under hexagon lights"
              width={2400}
              height={1783}
              sizes="(max-width: 1024px) 38vw, 19vw"
              className="cut absolute -bottom-12 -right-4 hidden w-[38%] border-4 border-accent object-cover lg:block"
            />
          </div>
          <div className="min-w-0 flex-1 basis-[400px]">
            <p className="font-label text-[15px] font-bold uppercase tracking-[0.18em]">DYGI Drive</p>
            <h2 className="mt-3 font-display text-[44px] uppercase leading-[0.95] lg:text-[clamp(48px,5vw,76px)]">
              The gaming lab that comes to you
            </h2>
            <p className="mt-5 max-w-[520px] text-lg leading-relaxed">
              A fully fitted esports bus for schools, community events and celebrations. Book a
              party, or bring the experience to your school.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/dygi-drive"
                className="cut bg-[#0B0B0C] px-7 py-4 font-label text-base font-bold uppercase tracking-[0.06em] text-accent"
              >
                See the Drive
              </Link>
              <Link
                href="/for-schools"
                className="cut border-2 border-[#0B0B0C] px-6 py-3.5 font-label text-base font-bold uppercase tracking-[0.06em]"
              >
                Bring it to your school
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* WAVE DIVIDER */}
      <div aria-hidden="true" className="relative h-[72px] overflow-hidden bg-canvas">
        <svg
          className="absolute left-0 top-0 h-[72px] w-[200%] animate-wave"
          viewBox="0 0 2880 72"
          preserveAspectRatio="none"
        >
          <path
            d="M0 0H2880V24C2640 72 2400 72 2160 36S1680 0 1440 24 960 72 720 36 240 0 0 24Z"
            fill="#FB8500"
          />
        </svg>
      </div>

      {/* DYGI HUB — YWCA St. Paul + Velocity, drifting hexagons */}
      <section
        id="hub"
        className="reveal relative overflow-hidden bg-canvas px-5 py-20 lg:px-[clamp(20px,5vw,72px)] lg:py-28"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 100 100"
          className="absolute left-[4%] top-[12%] w-[140px] animate-drift opacity-50"
        >
          <polygon points="50,4 92,27 92,73 50,96 8,73 8,27" fill="none" stroke="#7FD4FF" strokeWidth="2" />
        </svg>
        <svg
          aria-hidden="true"
          viewBox="0 0 100 100"
          className="absolute right-[6%] top-[6%] w-[90px] animate-drift opacity-45 [animation-delay:-3s]"
        >
          <polygon points="50,4 92,27 92,73 50,96 8,73 8,27" fill="none" stroke="#FB8500" strokeWidth="2.5" />
        </svg>
        <svg
          aria-hidden="true"
          viewBox="0 0 100 100"
          className="absolute bottom-[8%] right-[12%] w-[180px] animate-drift opacity-30 [animation-delay:-6s]"
        >
          <polygon points="50,4 92,27 92,73 50,96 8,73 8,27" fill="none" stroke="#7FD4FF" strokeWidth="1.5" />
        </svg>

        <div className="relative mx-auto max-w-[1296px]">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-[720px]">
              <p className="font-label text-[15px] uppercase tracking-[0.18em] text-accent-ink">
                DYGI Hub · YWCA St. Paul · with Velocity
              </p>
              <h2 className="mt-3 font-display text-[44px] uppercase leading-[0.95] lg:text-[clamp(52px,6vw,88px)]">
                Step inside the new <span className="text-accent">Tech Hub</span>
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-ink/80">
                A place to discover a new passion, build new skills and reinvent your future, with
                Velocity’s wraparound support behind every step.
              </p>
            </div>
            <Link
              href="/dygi-hub"
              className="cut bg-accent px-7 py-4 font-label text-base font-bold uppercase tracking-[0.06em] text-[#0B0B0C] transition-colors hover:bg-accent-hover"
            >
              RSVP for the opening
            </Link>
          </div>

          <div className="cut overflow-hidden border border-[#1F4A62]">
            <YouTubeFacade
              id="7CHo5BF6988"
              title="YWCA Tour Walkthrough"
              meta="5:04 · Game room · Lounge · Pods · Simulation · Trades"
            />
          </div>
          <p className="mt-4 font-label text-xs uppercase tracking-[0.08em] text-muted">
            Thumbnail first; the video loads only when played, so the page stays fast
          </p>
        </div>
      </section>

      {/* WATCH DYGI — horizontal row of facades */}
      <section aria-label="Watch DYGI" className="reveal overflow-hidden bg-deep py-16 lg:py-20">
        <div className="mx-auto mb-7 flex max-w-[1296px] flex-wrap items-end justify-between gap-4 px-5 lg:px-[clamp(20px,5vw,72px)]">
          <h2 className="font-display text-4xl uppercase leading-none lg:text-[48px]">
            Watch DYGI in action
          </h2>
          <a
            href="https://www.youtube.com/@dygi"
            target="_blank"
            rel="noreferrer"
            className="font-label text-[15px] text-accent-ink hover:text-accent-hover"
          >
            All videos on YouTube →
          </a>
        </div>
        <div className="flex gap-5 overflow-x-auto px-5 pb-4 lg:px-[clamp(20px,5vw,72px)]">
          {videos.map((video) => (
            <div key={video.id} className="w-[300px] shrink-0">
              <div className="cut overflow-hidden bg-panel">
                <YouTubeFacade id={video.id} title={video.title} meta={video.len} />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* TEAM — hover/focus swaps full body → headshot */}
      <section className="reveal mx-auto max-w-[1296px] px-5 py-20 lg:px-[clamp(20px,5vw,72px)] lg:py-28">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
          <h2 className="font-display text-[44px] uppercase leading-none lg:text-[64px]">
            Meet the team
          </h2>
          <p className="font-label text-sm uppercase tracking-[0.06em] text-muted">
            Hover a card: full body → headshot
          </p>
        </div>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 lg:gap-5">
          {team.map((person) => (
            <article
              key={person.name}
              className="group cut relative aspect-[3/4] overflow-hidden bg-[#11202A]"
            >
              <Image
                src={person.full}
                alt=""
                aria-hidden="true"
                fill
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                className="object-cover transition-opacity duration-300 group-hover:opacity-0 group-focus-within:opacity-0"
              />
              <Image
                src={person.head}
                alt={`${person.name} — ${person.role}`}
                fill
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                className="object-cover scale-105 opacity-0 transition-all duration-300 group-hover:scale-100 group-hover:opacity-100 group-focus-within:scale-100 group-focus-within:opacity-100"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0B0B0C] via-[#0B0B0C]/70 to-transparent p-4 text-on-dark">
                <h3 className="font-display text-xl uppercase leading-none lg:text-[26px]">
                  {person.name}
                </h3>
                <p className="mt-1 text-sm text-on-dark/75">{person.role}</p>
              </div>
            </article>
          ))}
        </div>
        <Link href="/dygi-team" className="mt-8 inline-block font-label text-[15px] text-accent-ink hover:text-accent-hover">
          Meet the whole team →
        </Link>
      </section>

      {/* LOCATIONS — cards + map panel */}
      <section className="reveal bg-panel px-5 py-20 lg:px-[clamp(20px,5vw,72px)] lg:py-28">
        <div className="mx-auto flex max-w-[1296px] flex-wrap gap-12">
          <div className="min-w-0 flex-1 basis-[360px]">
            <p className="font-label text-[15px] uppercase tracking-[0.18em] text-accent-ink">Locations</p>
            <h2 className="mt-3 font-display text-[44px] uppercase leading-none lg:text-[64px]">
              Find DYGI near you
            </h2>
            <div className="mt-7 space-y-3">
              {places.map((place) => (
                <div
                  key={place.name}
                  className="cut flex items-center justify-between gap-4 border-l-4 border-accent bg-[#0B2433] px-5 py-4 text-on-dark"
                >
                  <div>
                    <p className="text-lg font-semibold">{place.name}</p>
                    <p className="mt-1 text-sm text-on-dark/70">{place.addr}</p>
                    <p className="mt-1 font-label text-xs uppercase tracking-[0.08em] text-accent-ink">
                      {place.tag}
                    </p>
                  </div>
                  <Link
                    href="/locations"
                    className="whitespace-nowrap font-label text-sm text-accent hover:text-accent-hover"
                  >
                    Directions →
                  </Link>
                </div>
              ))}
            </div>
          </div>

          <div className="cut relative min-h-[460px] flex-[1.3] basis-[480px] bg-[#0E2C3D] bg-[linear-gradient(#16384C_1px,transparent_1px),linear-gradient(90deg,#16384C_1px,transparent_1px)] bg-[length:48px_48px]">
            <span
              aria-hidden="true"
              className="absolute left-[34%] top-[38%] h-[22px] w-[22px] rotate-[-45deg] rounded-[50%_50%_50%_0] border-[3px] border-[#0B0B0C] bg-accent"
            />
            <span
              aria-hidden="true"
              className="absolute left-[46%] top-[56%] h-[22px] w-[22px] rotate-[-45deg] rounded-[50%_50%_50%_0] border-[3px] border-[#0B0B0C] bg-accent"
            />
            <span
              aria-hidden="true"
              className="absolute left-[63%] top-[47%] h-[22px] w-[22px] rotate-[-45deg] rounded-[50%_50%_50%_0] border-[3px] border-[#0B0B0C] bg-accent"
            />
            <p className="absolute bottom-4 left-5 font-label text-xs uppercase tracking-[0.08em] text-on-dark/70">
              Interactive map: pin and card highlight each other
            </p>
          </div>
        </div>
      </section>

      {/* PARTNER SITES */}
      <section
        aria-label="Partner sites"
        className="reveal mx-auto flex max-w-[1296px] flex-wrap items-center justify-between gap-10 px-5 py-14 lg:px-[clamp(20px,5vw,72px)]"
      >
        <p className="font-label text-sm uppercase tracking-[0.18em] text-muted">Partner sites</p>
        {partners.map((partner) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={partner.src}
            src={partner.src} loading="lazy" decoding="async"
            alt={partner.alt}
            className="h-14 w-auto max-w-[200px] object-contain opacity-90 lg:h-16"
          />
        ))}
      </section>

      {/* SPONSORS — cream band with marquee + tiers */}
      <section aria-label="Sponsors" className="reveal overflow-hidden bg-cream py-20 text-[#0B0B0C] lg:py-24">
        <div className="mx-auto max-w-[1296px] px-5 lg:px-[clamp(20px,5vw,72px)]">
          <p className="font-label text-[15px] font-bold uppercase tracking-[0.18em] text-[#033047]">
            Our sponsors
          </p>
          <h2 className="mt-3 font-display text-[40px] uppercase leading-none lg:text-[clamp(44px,5vw,72px)]">
            Powered by people who believe in them
          </h2>
        </div>

        <div className="my-12 overflow-hidden border-y border-[#D6D0C4] py-7">
          <div className="flex w-max animate-marquee gap-[72px] whitespace-nowrap font-display text-[28px] uppercase text-[#4A5A63] lg:text-[34px]">
            {[...sponsorNames, ...sponsorNames].map((name, index) => (
              <span key={`${name}-${index}`} aria-hidden={index >= sponsorNames.length}>
                {name}
              </span>
            ))}
          </div>
        </div>

        <div className="mx-auto max-w-[1296px] px-5 lg:px-[clamp(20px,5vw,72px)]">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {tiers.map((tier) => (
              <div key={tier.name} className={`cut p-6 ${tier.style}`}>
                <p className="font-label text-sm font-bold uppercase tracking-[0.1em]">{tier.name}</p>
                <p className="mt-2 font-display text-[44px] leading-none uppercase">{tier.price}</p>
              </div>
            ))}
          </div>
          <div className="mt-7 flex flex-wrap items-center gap-4">
            <Link
              href="/get-involved"
              className="cut bg-[#0B0B0C] px-7 py-4 font-label text-base font-bold uppercase tracking-[0.06em] text-accent"
            >
              Become a sponsor
            </Link>
            <span className="font-label text-xs uppercase tracking-[0.06em] text-[#5E6B72]">
              Sponsor names shown until logo files arrive
            </span>
          </div>
        </div>
      </section>

      {/* LET'S TALK */}
      <section
        id="contact"
        className="reveal relative overflow-hidden border-t border-line bg-canvas px-5 py-20 lg:px-[clamp(20px,5vw,72px)] lg:py-24"
      >
        <div aria-hidden="true" className="absolute right-0 top-0 hidden h-full w-[42%] lg:block">
          <Image
            src="/team/group/team-photo-1.jpg"
            alt=""
            fill
            sizes="42vw"
            className="object-cover opacity-35"
          />
        </div>
        <div className="relative mx-auto max-w-[1296px]">
          <h2 className="font-display text-[56px] uppercase leading-[0.92] lg:text-[clamp(64px,8vw,120px)]">
            Let’s <span className="text-accent">talk.</span>
          </h2>
          <p className="mt-6 max-w-[520px] text-lg leading-relaxed text-ink/80">
            Tell us who you are and we’ll get you to the right person.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/contact-dygi/enroll"
              className="cut bg-accent px-7 py-4 font-label text-base font-bold uppercase tracking-[0.06em] text-[#0B0B0C] transition-colors hover:bg-accent-hover"
            >
              I’m a parent or student
            </Link>
            <Link
              href="/contact-dygi/business"
              className="cut bg-cream px-7 py-4 font-label text-base font-bold uppercase tracking-[0.06em] text-[#0B0B0C]"
            >
              I’m an organisation
            </Link>
          </div>
          <p className="mt-8 text-lg">
            Or call our assistant any time:{' '}
            <a href="tel:+16512406366" className="font-label text-2xl font-bold text-accent-ink">
              651-240-6366
            </a>
          </p>
        </div>
      </section>

      {/* CHAT ASSISTANT — placeholder panel per the brief */}
      <aside
        aria-label="Chat with DYGI"
        className="cut fixed bottom-24 right-5 z-30 hidden w-[300px] bg-cream p-5 text-[#0B0B0C] shadow-card lg:bottom-7 lg:right-7 lg:block"
      >
        <p className="font-label text-[13px] font-bold uppercase tracking-[0.08em] text-[#033047]">
          DYGI Assistant
        </p>
        <p className="mt-2 text-[15px] leading-relaxed">
          Hi there! Ask me about programs, the Drive, or how to get involved.
        </p>
        <Link
          href="/contact-dygi"
          className="mt-3 flex min-h-11 w-full items-center justify-center bg-accent font-label text-sm font-bold uppercase tracking-[0.06em] text-[#0B0B0C]"
        >
          Start a chat
        </Link>
      </aside>




    </>
  );
}

