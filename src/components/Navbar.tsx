import { useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { DRIVER_PORTAL_URL, LOGO_IMAGE, PASSENGER_APP_URL } from '../data/baylineData';

interface NavbarProps {
  isDark: boolean;
  onToggleTheme: () => void;
}

const NAV_LINKS = [
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'Fleet & App', href: '#our-fleet' },
  { label: 'Campus & Business', href: '#business-student-rides' },
  { label: 'Drive with BayLine', href: '#drive-with-bayline' },
  { label: 'Safety', href: '#safety' },
  { label: 'FAQ', href: '#faq' },
];

export function Navbar({ isDark, onToggleTheme }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 dark:bg-[#111827]/95 backdrop-blur-md border-b border-gray-200 dark:border-gray-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 lg:gap-8">
        <a
          href="#top"
          className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981] rounded-md"
        >
          <img
            src={LOGO_IMAGE}
            alt="BayLine logo"
            className="h-9 w-9 rounded-lg object-cover ring-1 ring-emerald-500/30 shadow-xs shrink-0"
          />
          <span className="font-display text-2xl font-extrabold tracking-tight text-[#10B981]">
            BayLine
          </span>
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-4 xl:gap-6 text-[13px] xl:text-sm font-medium text-gray-700 dark:text-gray-300"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-[#10B981] dark:hover:text-[#10B981] transition-colors whitespace-nowrap shrink-0 py-1 underline-offset-8 hover:underline decoration-[#10B981]/60"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="h-10 w-10 inline-flex items-center justify-center rounded-lg border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981]"
          >
            {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <a
            href={DRIVER_PORTAL_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="h-10 px-4 inline-flex items-center justify-center rounded-lg border border-gray-300 dark:border-gray-600 text-sm font-semibold text-gray-900 dark:text-gray-100 hover:border-[#10B981] hover:text-[#059669] dark:hover:text-[#10B981] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981]"
          >
            Driver Portal
          </a>

          <a
            href={PASSENGER_APP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="h-10 px-4 inline-flex items-center justify-center rounded-lg bg-[#10B981] hover:bg-[#059669] text-sm font-semibold text-white transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981] focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#111827]"
          >
            Open Passenger App
          </a>
        </div>

        <div className="flex lg:hidden items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="h-10 w-10 inline-flex items-center justify-center rounded-lg border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors cursor-pointer"
          >
            {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            className="h-10 w-10 inline-flex items-center justify-center rounded-lg border border-gray-200 dark:border-gray-700 text-gray-800 dark:text-gray-100 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden border-t border-gray-200 dark:border-gray-800 bg-white dark:bg-[#111827] px-4 sm:px-6 pt-3 pb-5 space-y-4">
          <nav aria-label="Mobile navigation" className="flex flex-col divide-y divide-gray-100 dark:divide-gray-800">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="py-3 text-base font-medium text-gray-800 dark:text-gray-100 hover:text-[#10B981] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="flex flex-col sm:flex-row gap-3 pt-1">
            <a
              href={PASSENGER_APP_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="h-11 px-5 inline-flex items-center justify-center rounded-lg bg-[#10B981] hover:bg-[#059669] text-sm font-semibold text-white transition-colors whitespace-nowrap"
            >
              Open Passenger App
            </a>
            <a
              href={DRIVER_PORTAL_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="h-11 px-5 inline-flex items-center justify-center rounded-lg border border-gray-300 dark:border-gray-600 text-sm font-semibold text-gray-900 dark:text-gray-100 hover:border-[#10B981] transition-colors whitespace-nowrap"
            >
              Driver Portal
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
