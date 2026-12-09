import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { YouTubeFacade } from '@/components/YouTubeFacade';

export const metadata: Metadata = {
  title: 'DYGI Hub',
  description:
    'The DYGI Tech Hub at YWCA St. Paul, with Velocity — game room, lounge, pods, simulation and trades spaces for youth.',
  alternates: { canonical: '/dygi-hub' },
};

const rooms = [
  { name: 'Game room', img: '/hub/game-room/gameroom01.jpg' },
  { name: 'Lounge', img: '/hub/lounge/lounge01.jpg' },
  { name: 'Pods room', img: '/hub/pods-room/podsroom01.jpg' },
  { name: 'Simulation room', img: '/hub/simulation-room/simulationroom01.jpg' },
  { name: 'Trades room', img: '/hub/trades-room/tradesroom01.jpg' },
  { name: 'Office', img: '/hub/other/officeroom01.jpg' },
];

export default function HubPage() {
  return (
    <>
      <section className="bg-[linear-gradient(120deg,#0B2433_0%,#0B0B0C_70%)] px-5 pb-16 pt-20 lg:px-[clamp(20px,5vw,72px)] lg:pb-24 lg:pt-28">
        <div className="mx-auto max-w-[1296px]">
          <p className="font-label text-[15px] uppercase tracking-[0.18em] text-accent">
            DYGI Hub · YWCA St. Paul · with Velocity
          </p>
          <h1 className="mt-4 max-w-[820px] font-display text-[48px] uppercase leading-[0.95] lg:text-[clamp(56px,7vw,96px)]">
            Step inside the new <span className="text-accent">Tech Hub</span>
          </h1>
          <p className="mt-6 max-w-[640px] text-lg leading-relaxed text-ink/80">
            A place to discover a new passion, build new skills and reinvent your future, with
            Velocity&rsquo;s wraparound support behind every step.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/contact-dygi/enroll"
              className="cut bg-accent px-7 py-4 font-label text-base font-bold uppercase tracking-[0.06em] text-[#0B0B0C] transition-colors hover:bg-accent-hover"
            >
              Sign up for the opening
            </Link>
            <Link
              href="/locations"
              className="cut border border-[#2C5A73] bg-panel px-7 py-4 font-label text-base font-bold uppercase tracking-[0.06em] text-ink"
            >
              Find the Hub
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1296px] px-5 py-16 lg:px-[clamp(20px,5vw,72px)] lg:py-20">
        <h2 className="font-display text-3xl uppercase lg:text-[44px]">Take the tour</h2>
        <div className="cut mt-6 overflow-hidden border border-[#1F4A62]">
          <YouTubeFacade
            id="7CHo5BF6988"
            title="YWCA Tour Walkthrough"
            meta="5:04 · Game room · Lounge · Pods · Simulation · Trades"
          />
        </div>
      </section>

      <section className="mx-auto max-w-[1296px] px-5 pb-20 lg:px-[clamp(20px,5vw,72px)]">
        <h2 className="font-display text-3xl uppercase lg:text-[44px]">The rooms</h2>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {rooms.map((room) => (
            <li key={room.name} className="cut relative aspect-[4/3] overflow-hidden bg-panel">
              <Image
                src={room.img}
                alt={`${room.name} at the DYGI Tech Hub`}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover"
              />
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0B0B0C] to-transparent p-4 font-display text-xl uppercase text-on-dark">
                {room.name}
              </span>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-sm text-muted">
          Openings and session times are announced through{' '}
          <Link href="/newsletter" className="font-semibold text-link underline">
            news
          </Link>{' '}
          and{' '}
          <Link href="/events" className="font-semibold text-link underline">
            events
          </Link>
          .
        </p>
      </section>
    </>
  );
}
