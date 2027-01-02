import { useState } from 'react';
import { ChevronDown, Mail, MapPin, Phone, Sparkles } from 'lucide-react';
import { DRIVER_PORTAL_URL, FAQ_ITEMS, LOGO_IMAGE, PASSENGER_APP_URL } from '../data/baylineData';

interface FaqAndFooterProps {
  onOpenLegal: (doc: 'terms' | 'privacy') => void;
}

export function FaqAndFooter({ onOpenLegal }: FaqAndFooterProps) {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  return (
    <>
      <section
        id="faq"
        className="py-20 lg:py-24 bg-white dark:bg-[#111827] border-b border-gray-200 dark:border-gray-800 transition-colors"
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <p className="text-sm font-semibold text-[#059669] dark:text-[#10B981] mb-2">
              Frequently Asked Questions
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-gray-900 dark:text-white">
              Clear answers before your first ride.
            </h2>
            <p className="text-base text-gray-600 dark:text-gray-400 mt-3 leading-relaxed">
              Payments, South African coverage areas, PrDP driver requirements, and how our safety features protect passengers.
            </p>
          </div>

          <div className="divide-y divide-gray-200 dark:divide-gray-800 border-t border-b border-gray-200 dark:border-gray-800">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div key={item.id}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenId(isOpen ? null : item.id)}
                    className="w-full py-5 flex items-center justify-between gap-4 text-left cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981] rounded-sm"
                  >
                    <div>
                      <span className="text-xs font-medium text-[#059669] dark:text-[#10B981] block mb-1">
                        {item.category}
                      </span>
                      <span className="font-display text-base sm:text-lg font-semibold text-gray-900 dark:text-white group-hover:text-[#059669] dark:group-hover:text-[#10B981] transition-colors">
                        {item.question}
                      </span>
                    </div>
                    <ChevronDown
                      className={`h-5 w-5 text-gray-400 shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#10B981]' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="pb-6 pr-8 text-sm sm:text-base text-gray-600 dark:text-gray-300 leading-relaxed">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <footer className="bg-gray-50 dark:bg-[#0D1321] text-gray-600 dark:text-gray-400 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
          <div className="mb-10 pb-6 border-b border-gray-200 dark:border-gray-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-sm">
            <p className="inline-flex items-center gap-2 font-medium text-gray-800 dark:text-gray-200">
              <Sparkles className="h-4 w-4 text-amber-500 shrink-0" />
              Wishing South Africa a Merry Christmas and a safe, prosperous New Year 2027.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-8">
            <div className="md:col-span-5 space-y-4">
              <a
                href="#top"
                className="inline-flex items-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981] rounded-md"
              >
                <img
                  src={LOGO_IMAGE}
                  alt="BayLine logo"
                  className="h-11 w-11 rounded-xl object-cover ring-1 ring-emerald-500/30 shrink-0"
                />
                <span className="font-display text-2xl font-extrabold tracking-tight text-[#10B981]">
                  BayLine
                </span>
              </a>
              <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed max-w-sm">
                Safe, affordable Hatchback, Sedan, and SUV 6-Seater rides built for Polokwane, Johannesburg, Cape Town, and commuter corridors across South Africa.
              </p>
              <div className="flex flex-wrap gap-3 pt-1">
                <a
                  href={PASSENGER_APP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-semibold text-[#059669] dark:text-[#10B981] hover:underline"
                >
                  Open Passenger App
                </a>
                <span aria-hidden="true" className="text-gray-300 dark:text-gray-700">·</span>
                <a
                  href={DRIVER_PORTAL_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-semibold text-gray-800 dark:text-gray-200 hover:text-[#10B981] hover:underline"
                >
                  Become a Driver
                </a>
              </div>
            </div>

            <div className="md:col-span-3">
              <h3 className="font-display text-sm font-bold text-gray-900 dark:text-white mb-4">
                Quick Links
              </h3>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <a href="#how-it-works" className="hover:text-[#10B981] transition-colors">
                    How It Works
                  </a>
                </li>
                <li>
                  <a href="#our-fleet" className="hover:text-[#10B981] transition-colors">
                    Fleet &amp; App
                  </a>
                </li>
                <li>
                  <a href="#business-student-rides" className="hover:text-[#10B981] transition-colors">
                    Campus &amp; Business Rides
                  </a>
                </li>
                <li>
                  <a href="#safety" className="hover:text-[#10B981] transition-colors">
                    Safety First
                  </a>
                </li>
                <li>
                  <a href="#drive-with-bayline" className="hover:text-[#10B981] transition-colors">
                    Drive with BayLine
                  </a>
                </li>
                <li>
                  <a href="#install-android" className="hover:text-[#10B981] transition-colors">
                    Install on Android
                  </a>
                </li>
                <li>
                  <a href="#faq" className="hover:text-[#10B981] transition-colors">
                    FAQ
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:col-span-4">
              <h3 className="font-display text-sm font-bold text-gray-900 dark:text-white mb-4">
                Support &amp; Office
              </h3>
              <ul className="space-y-3 text-sm">
                <li className="flex items-start gap-2.5">
                  <Mail className="h-4 w-4 text-[#10B981] shrink-0 mt-0.5" />
                  <a
                    href="mailto:baylinesa.support@gmail.com"
                    className="hover:text-[#10B981] transition-colors"
                  >
                    baylinesa.support@gmail.com
                  </a>
                </li>
                <li className="flex items-start gap-2.5">
                  <Phone className="h-4 w-4 text-[#10B981] shrink-0 mt-0.5" />
                  <a
                    href="tel:+27150000482"
                    className="font-mono hover:text-[#10B981] transition-colors tabular-nums"
                  >
                    +27 15 000 0482
                  </a>
                </li>
                <li className="flex items-start gap-2.5">
                  <MapPin className="h-4 w-4 text-[#10B981] shrink-0 mt-0.5" />
                  <span>Polokwane · Johannesburg · Cape Town, South Africa</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 pt-8 border-t border-gray-200 dark:border-gray-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-gray-500 dark:text-gray-400">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <p>© {new Date().getFullYear()} BayLine South Africa (Pty) Ltd. All rights reserved.</p>
              <span aria-hidden="true" className="hidden sm:inline text-gray-300 dark:text-gray-700">|</span>
              <span className="font-mono text-[11px] text-gray-400 dark:text-gray-500">
                v1.1 • Polokwane &amp; South Africa
              </span>
            </div>
            <div className="flex items-center gap-5">
              <button
                type="button"
                onClick={() => onOpenLegal('terms')}
                className="hover:text-[#10B981] transition-colors cursor-pointer"
              >
                Terms of Service
              </button>
              <button
                type="button"
                onClick={() => onOpenLegal('privacy')}
                className="hover:text-[#10B981] transition-colors cursor-pointer"
              >
                Privacy Policy
              </button>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
