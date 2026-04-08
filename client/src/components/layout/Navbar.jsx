import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ThemeToggle } from './ThemeToggle.jsx';
import { PROFILE } from '../../data/profile.js';

const links = [
  { href: '#top', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Services' },
  { href: '#projects', label: 'Projects' },
  { href: '#contact', label: 'Contact' },
];

/** Split name: first segment + rest (for logo “Name**blue**” style) */
const nameParts = PROFILE.name.trim().split(/\s+/);
const logoFirst = nameParts[0] || 'Portfolio';
const logoRest = nameParts.slice(1).join(' ') || 'Dev';

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-zinc-100 bg-white/90 backdrop-blur-md dark:border-zinc-800 dark:bg-zinc-950/90">
      <nav className="relative mx-auto flex h-[4.25rem] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="#top"
          className="z-10 flex shrink-0 items-center gap-1 font-display text-lg font-bold tracking-tight text-zinc-900 dark:text-white sm:text-xl"
        >
          <span>{logoFirst}</span>
          <span className="text-brand">{logoRest}</span>
        </a>

        <ul className="absolute left-1/2 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 items-center gap-1 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="rounded-lg px-3 py-2 text-sm font-medium text-zinc-600 transition hover:text-brand dark:text-zinc-400 dark:hover:text-brand"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="z-10 flex items-center gap-2 sm:gap-3">
          <ThemeToggle />
          <a
            href={`mailto:${PROFILE.email}`}
            className="hidden items-center gap-2 rounded-l-xl bg-brand-soft px-4 py-2.5 text-sm font-medium text-zinc-800 transition hover:bg-brand-soft/80 dark:bg-brand/15 dark:text-zinc-100 dark:hover:bg-brand/25 lg:inline-flex"
          >
            <EnvelopeIcon className="h-4 w-4 shrink-0 text-brand" aria-hidden />
            <span className="max-w-[200px] truncate xl:max-w-none">{PROFILE.email}</span>
          </a>
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-200 text-zinc-700 md:hidden dark:border-zinc-700 dark:text-zinc-200"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label="Menu"
          >
            <span className="text-lg">{open ? '✕' : '☰'}</span>
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-zinc-100 dark:border-zinc-800 md:hidden"
          >
            <ul className="flex flex-col gap-0.5 px-4 py-4">
              {links.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="block rounded-lg px-3 py-2.5 text-sm font-medium text-zinc-700 hover:bg-zinc-50 dark:text-zinc-300 dark:hover:bg-zinc-800"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={`mailto:${PROFILE.email}`}
                  onClick={() => setOpen(false)}
                  className="mt-1 flex items-center gap-2 rounded-lg bg-brand-soft px-3 py-2.5 text-sm font-medium text-brand dark:bg-brand/15"
                >
                  <EnvelopeIcon className="h-4 w-4" aria-hidden />
                  {PROFILE.email}
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

function EnvelopeIcon({ className }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75"
      />
    </svg>
  );
}
