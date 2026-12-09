'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ThemeToggle } from '@/components/ThemeToggle';

/**
 * Header nav per build-kit comp (Main.dc.html): flat uppercase nav in Tektur
 * plus an orange "Contact us" cut button. Dark-first.
 */
const nav = [
  { label: 'Programs', href: '/programs' },
  { label: 'For schools', href: '/for-schools' },
  { label: 'DYGI Drive', href: '/dygi-drive' },
  { label: 'Locations', href: '/locations' },
  { label: 'About', href: '/about-dygi' },
  { label: 'Events', href: '/events' },
  { label: 'Donate', href: '/donate' },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  const isActive = (href: string) =>
    pathname === href || (href !== '/' && pathname.startsWith(`${href}/`));

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-canvas/90 backdrop-blur">
      <div className="mx-auto flex max-w-[1296px] flex-wrap items-center gap-x-6 gap-y-3 px-5 py-4 lg:px-[clamp(20px,5vw,72px)]">
        <Link href="/" aria-label="DYGI home" className="shrink-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/brand/logo-horizontal-inverted.svg"
            alt="DYGI"
            className="logo-on-dark h-[34px] w-auto"
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/brand/logo-horizontal.svg"
            alt="DYGI"
            className="logo-on-light h-[34px] w-auto"
          />
        </Link>

        <nav
          aria-label="Main"
          className="ml-auto hidden items-center gap-7 font-label text-[15px] font-medium uppercase tracking-[0.04em] lg:flex"
        >
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? 'page' : undefined}
              className="inline-flex min-h-11 items-center px-0.5 text-ink transition-colors hover:text-accent-ink aria-[current=page]:text-accent-ink"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="ml-auto hidden items-center gap-3 lg:flex">
          <ThemeToggle />
          <Link
            href="/contact-dygi"
            className="cut bg-accent px-6 py-3 font-label text-[15px] font-bold uppercase tracking-[0.06em] text-[#0B0B0C] transition-colors hover:bg-accent-hover"
          >
            Contact us
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? 'Close menu' : 'Open menu'}
          className="ml-auto flex h-11 w-11 items-center justify-center border border-line text-ink lg:hidden"
        >
          <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
            {open ? (
              <path d="M5 5l14 14M19 5L5 19" stroke="currentColor" strokeWidth="2" />
            ) : (
              <path d="M3 6h18M3 12h18M3 18h18" stroke="currentColor" strokeWidth="2" />
            )}
          </svg>
        </button>
      </div>

      {open ? (
        <div id="mobile-nav" className="border-t border-line bg-canvas lg:hidden">
          <nav aria-label="Mobile" className="px-5 py-4">
            <ul className="space-y-1">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="block min-h-11 px-1 py-3 font-display text-2xl uppercase text-ink"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-4 flex items-center justify-between gap-3">
              <span className="font-label text-xs uppercase tracking-[0.08em] text-muted">Theme</span>
              <ThemeToggle />
            </div>
            <Link
              href="/contact-dygi"
              onClick={() => setOpen(false)}
              className="cut mt-3 flex min-h-12 items-center justify-center bg-accent px-6 py-3 font-label text-sm font-bold uppercase tracking-[0.06em] text-[#0B0B0C]"
            >
              Contact us
            </Link>
          </nav>
        </div>
      ) : null}
    </header>
  );
}

