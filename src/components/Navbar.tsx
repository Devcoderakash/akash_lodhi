import { useEffect, useState } from 'react';
import { withBase } from '../lib/base';
import { Menu, X } from 'lucide-react';
import { MochiAvatar } from './MochiAvatar';
import { MOCHI_OPEN_EVENT } from './MochiAgent';

const LINKS = [
  { label: 'Work', href: '#work' },
  { label: 'About', href: '#capabilities' },
  { label: 'Now', href: '#now' },
  { label: 'Journey', href: '#journey' },
  { label: 'Credentials', href: '#credentials', ariaLabel: 'Licenses and certifications' },
  { label: 'Contact', href: '#contact' },
] as const;

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const openMochi = () => {
    setMenuOpen(false);
    window.dispatchEvent(new CustomEvent(MOCHI_OPEN_EVENT));
  };

  useEffect(() => {
    if (!menuOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 1024px)');
    const closeOnDesktop = () => {
      if (desktop.matches) setMenuOpen(false);
    };

    desktop.addEventListener('change', closeOnDesktop);
    return () => desktop.removeEventListener('change', closeOnDesktop);
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
      <div className="mx-auto grid h-16 max-w-[1280px] grid-cols-[1fr_auto] items-center gap-4 px-4 sm:h-20 sm:px-6 md:px-14 lg:grid-cols-[auto_1fr_auto]">
        <a
          href="#top"
          aria-label="Akash Lodhi — back to top"
          className="group inline-flex min-h-11 items-center gap-2.5 justify-self-start font-mono text-[12px] font-medium tracking-[0.02em] transition-colors duration-300 hover:text-accent-text"
        >
          <img
            src={withBase('/portrait-480.webp')}
            alt=""
            width="30"
            height="30"
            loading="eager"
            className="h-[30px] w-[30px] rounded-full border border-border object-cover transition-colors duration-300 group-hover:border-accent-text"
          />
          <span>Akash Lodhi</span>
        </a>

        <p className="hidden items-center gap-2 justify-self-center font-mono text-[12px] tracking-[0.02em] text-muted lg:flex">
          <span className="live-dot" aria-hidden="true" />
          Available for work
        </p>

        <nav
          aria-label="Primary"
          className="hidden items-center gap-3 justify-self-end font-mono text-[11px] tracking-[0.04em] lg:flex xl:gap-5 xl:text-[12px]"
        >
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              aria-label={'ariaLabel' in link ? link.ariaLabel : undefined}
              className="group inline-flex min-h-11 items-center gap-1 px-1 transition-colors duration-300 hover:text-accent-text sm:px-0"
            >
              <span
                className="h-1 w-1 rounded-full bg-accent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                aria-hidden="true"
              />
              {link.label}
            </a>
          ))}

          <button
            type="button"
            onClick={openMochi}
            className="group ml-1 hidden min-h-11 items-center gap-1.5 rounded-full border border-border px-2.5 font-mono text-[10px] uppercase tracking-[0.06em] text-muted transition-colors duration-300 hover:border-accent-text hover:text-accent-text md:inline-flex"
            aria-label="Ask Mochi about Akash"
          >
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-muted-surface transition-transform duration-500 ease-expo group-hover:-rotate-6">
              <MochiAvatar className="h-[18px] w-[18px]" />
            </span>
            Mochi
          </button>
        </nav>

        <button
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="group inline-flex min-h-11 items-center gap-2 justify-self-end rounded-full border border-border px-3 font-mono text-[10px] uppercase tracking-[0.06em] text-muted transition-colors duration-300 hover:border-accent-text hover:text-accent-text lg:hidden"
        >
          {menuOpen ? (
            <X className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
          ) : (
            <Menu className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
          )}
          <span>{menuOpen ? 'Close' : 'Menu'}</span>
        </button>
      </div>

      {menuOpen ? (
        <div
          id="mobile-menu"
          className="absolute inset-x-0 top-full max-h-[calc(100dvh-4rem)] overflow-y-auto border-b border-border bg-background/95 shadow-[0_24px_50px_-24px_rgba(0,0,0,0.18)] backdrop-blur-md sm:max-h-[calc(100dvh-5rem)] lg:hidden"
        >
          <nav
            aria-label="Mobile primary"
            className="mx-auto grid max-w-[1280px] gap-x-8 px-4 py-3 sm:px-6 md:px-14 sm:grid-cols-2"
          >
            <div className="col-span-full flex items-center justify-between gap-4 border-b border-border py-3 font-mono text-[10px] uppercase tracking-[0.08em] text-muted sm:col-span-2">
              <span className="flex items-center gap-2">
                <span className="live-dot" aria-hidden="true" />
                Available for work
              </span>
              <span>Bhopal · IST</span>
            </div>

            {LINKS.map((link, index) => (
              <a
                key={link.href}
                href={link.href}
                aria-label={'ariaLabel' in link ? link.ariaLabel : undefined}
                onClick={() => setMenuOpen(false)}
                className="group flex min-h-12 items-center justify-between gap-3 border-b border-border font-mono text-[11px] uppercase tracking-[0.08em] text-muted transition-colors duration-300 hover:text-accent-text"
              >
                <span className="flex items-center gap-2.5">
                  <span className="text-[9px] text-muted/60" aria-hidden="true">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  {link.label}
                </span>
                <span
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                >
                  ↗
                </span>
              </a>
            ))}

            <button
              type="button"
              onClick={openMochi}
              className="group mt-4 inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-border px-4 font-mono text-[10px] uppercase tracking-[0.06em] text-muted transition-colors duration-300 hover:border-accent-text hover:text-accent-text sm:col-span-2"
            >
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-muted-surface transition-transform duration-500 ease-expo group-hover:-rotate-6">
                <MochiAvatar className="h-[18px] w-[18px]" />
              </span>
              Ask Mochi about Akash
            </button>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
