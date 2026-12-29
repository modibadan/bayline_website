import { CheckCircle2, CreditCard, MapPin, ShieldCheck } from 'lucide-react';

interface HowItWorksProps {
  cityLabel: string;
  pickup: string;
  dropoff: string;
}

export function HowItWorks({ cityLabel, pickup, dropoff }: HowItWorksProps) {
  return (
    <section
      id="how-it-works"
      className="py-20 lg:py-24 bg-white dark:bg-[#111827] border-b border-gray-100 dark:border-gray-800/80 transition-colors"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-14">
          <p className="text-sm font-semibold text-[#059669] dark:text-[#10B981] mb-2">
            How It Works
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-gray-900 dark:text-white">
            From pickup pin to arrival in three simple steps.
          </h2>
          <p className="text-base text-gray-600 dark:text-gray-400 mt-3 leading-relaxed">
            Whether you book a compact Hatchback, a comfortable Sedan, or a spacious SUV 6-Seater, every trip follows the same transparent flow.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {/* Step 1 */}
          <article className="flex flex-col border border-gray-200 dark:border-gray-800 rounded-2xl bg-gray-50/70 dark:bg-[#1F2937]/60 overflow-hidden">
            <div className="p-6 bg-gray-100/80 dark:bg-[#0F172A]/70 border-b border-gray-200 dark:border-gray-800 h-44 flex flex-col justify-between">
              <div className="flex items-center justify-between text-xs font-medium text-gray-500 dark:text-gray-400">
                <span>Live Route Map</span>
                <span className="font-mono text-[#059669] dark:text-[#10B981]">{cityLabel}</span>
              </div>
              <div className="relative flex flex-col gap-3 py-1">
                <div className="flex items-center gap-3">
                  <span className="h-7 w-7 rounded-full bg-[#10B981]/15 text-[#059669] dark:text-[#10B981] flex items-center justify-center shrink-0">
                    <MapPin className="h-3.5 w-3.5" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[11px] text-gray-500 dark:text-gray-400">Pickup</p>
                    <p className="text-sm font-semibold text-gray-900 dark:text-white truncate">
                      {pickup || 'Polokwane CBD'}
                    </p>
                  </div>
                </div>
                <div className="ml-3.5 h-3 border-l border-dashed border-gray-300 dark:border-gray-600" aria-hidden="true" />
                <div className="flex items-center gap-3">
                  <span className="h-7 w-7 rounded-full bg-gray-900 dark:bg-white text-white dark:text-gray-900 flex items-center justify-center shrink-0">
                    <MapPin className="h-3.5 w-3.5" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[11px] text-gray-500 dark:text-gray-400">Destination</p>
                    <p className="text-sm font-semibold text-gray-900 dark:text-white truncate">
                      {dropoff || 'Mall of the North'}
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="p-6 flex-1 flex flex-col">
              <span className="font-mono text-sm font-semibold text-[#059669] dark:text-[#10B981] mb-2">
                01
              </span>
              <h3 className="font-display text-lg font-bold text-gray-900 dark:text-white">
                Set your pickup &amp; destination on the live map.
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-2 leading-relaxed">
                Pick a street address, mall, campus gate, or airport terminal. BayLine locks your route distance and displays your estimated ZAR fare immediately.
              </p>
            </div>
          </article>

          {/* Step 2 */}
          <article className="flex flex-col border border-gray-200 dark:border-gray-800 rounded-2xl bg-gray-50/70 dark:bg-[#1F2937]/60 overflow-hidden">
            <div className="p-6 bg-gray-100/80 dark:bg-[#0F172A]/70 border-b border-gray-200 dark:border-gray-800 h-44 flex flex-col justify-between">
              <div className="flex items-center justify-between text-xs font-medium text-gray-500 dark:text-gray-400">
                <span>Driver Verification</span>
                <ShieldCheck className="h-4 w-4 text-[#10B981]" />
              </div>
              <div className="text-center my-auto">
                <p className="text-xs text-gray-500 dark:text-gray-400 mb-2">
                  Read PIN before boarding
                </p>
                <div className="inline-flex items-center gap-2 font-mono text-2xl font-bold tracking-widest text-gray-900 dark:text-white tabular-nums">
                  {['4', '8', '2', '9'].map((digit, i) => (
                    <span
                      key={i}
                      className="w-10 h-11 rounded-lg bg-white dark:bg-[#1F2937] border border-gray-200 dark:border-gray-700 flex items-center justify-center"
                    >
                      {digit}
                    </span>
                  ))}
                </div>
              </div>
              <p className="text-[11px] text-center text-gray-500 dark:text-gray-400">
                Verified PrDP · Valid vehicle disk
              </p>
            </div>
            <div className="p-6 flex-1 flex flex-col">
              <span className="font-mono text-sm font-semibold text-[#059669] dark:text-[#10B981] mb-2">
                02
              </span>
              <h3 className="font-display text-lg font-bold text-gray-900 dark:text-white">
                Choose your ride &amp; verify your driver with a secure 4-digit PIN.
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-2 leading-relaxed">
                Select Hatchback, Sedan, or SUV 6-Seater. Your driver can only begin the trip after entering the unique 4-digit PIN shown on your screen.
              </p>
            </div>
          </article>

          {/* Step 3 */}
          <article className="flex flex-col border border-gray-200 dark:border-gray-800 rounded-2xl bg-gray-50/70 dark:bg-[#1F2937]/60 overflow-hidden">
            <div className="p-6 bg-gray-100/80 dark:bg-[#0F172A]/70 border-b border-gray-200 dark:border-gray-800 h-44 flex flex-col justify-between">
              <div className="flex items-center justify-between text-xs font-medium text-gray-500 dark:text-gray-400">
                <span>Trip Receipt</span>
                <CheckCircle2 className="h-4 w-4 text-[#10B981]" />
              </div>
              <div className="space-y-2.5 my-auto">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600 dark:text-gray-300">Live trip link</span>
                  <span className="font-medium text-[#059669] dark:text-[#10B981]">Shared</span>
                </div>
                <div className="h-px bg-gray-200 dark:bg-gray-700" />
                <div className="flex items-center justify-between text-sm">
                  <span className="inline-flex items-center gap-1.5 text-gray-600 dark:text-gray-300">
                    <CreditCard className="h-4 w-4" />
                    Payment
                  </span>
                  <span className="font-mono font-semibold text-gray-900 dark:text-white tabular-nums">
                    Card · Cash · EFT
                  </span>
                </div>
              </div>
              <p className="text-[11px] text-gray-500 dark:text-gray-400">
                Digital receipt saved to trip history
              </p>
            </div>
            <div className="p-6 flex-1 flex flex-col">
              <span className="font-mono text-sm font-semibold text-[#059669] dark:text-[#10B981] mb-2">
                03
              </span>
              <h3 className="font-display text-lg font-bold text-gray-900 dark:text-white">
                Track your trip live and pay seamlessly.
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-2 leading-relaxed">
                Follow your route in real time, share your live location link with family or friends, and settle in cash, bank card, or Instant EFT when you arrive.
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
