import { ArrowRight, Car } from 'lucide-react';
import { DRIVER_PORTAL_URL, PASSENGER_APP_URL } from '../data/baylineData';

const TURFLOOP_PHOTO_URL = '/assets/aistudio/image_fbeb37a_44d73e72.jpg';

export function TurfloopShowcase() {
  return (
    <section
      id="turfloop-showcase"
      className="py-16 lg:py-20 bg-gray-50 dark:bg-[#0D1321] border-b border-gray-200 dark:border-gray-800 transition-colors"
    >
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Promotional Photo Card with subtle emerald border glow */}
        <div className="relative rounded-2xl overflow-hidden border border-emerald-500/45 shadow-[0_0_38px_rgba(16,185,129,0.2)] dark:shadow-[0_0_44px_rgba(16,185,129,0.24)] bg-[#131B26]">
          <div className="aspect-[6/5] w-full overflow-hidden">
            <img
              src={TURFLOOP_PHOTO_URL}
              alt="White BayLine Sedan picking up a student outside the University of Limpopo Turfloop Campus entrance gate"
              className="w-full h-full object-cover object-center"
            />
          </div>

          {/* Bottom subtle scrim for legible live badge without obstructing gate sign or car */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/75 via-black/35 to-transparent"
          />

          <div className="absolute left-4 bottom-4 right-4 flex items-center">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#111827]/90 backdrop-blur-md border border-emerald-400/50 px-3.5 py-1.5 text-xs sm:text-sm font-semibold text-white shadow-lg">
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse shrink-0"
              />
              <span>📍 Live in Polokwane, Mankweng &amp; Turfloop Campus</span>
            </span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-3">
          <a
            href={PASSENGER_APP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 h-12 px-6 rounded-lg bg-[#10B981] hover:bg-[#059669] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981] focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#0D1321]"
          >
            Book a Ride
            <ArrowRight className="h-4 w-4" />
          </a>
          <a
            href={DRIVER_PORTAL_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 h-12 px-6 rounded-lg border border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white hover:border-[#10B981] hover:text-[#059669] dark:hover:text-[#10B981] text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981]"
          >
            <Car className="h-4 w-4 text-[#10B981]" />
            Drive With Us
          </a>
        </div>
      </div>
    </section>
  );
}
