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
                <div className="flex items-center gap-3">
                  <span className="h-7 w-7 rounded-full bg-gray-900 dark:bg-white text-white dark:text-gray-900 flex items-center justify-center shrink-0">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[11px] text-gray-500 dark:text-gray-400">Drop-off</p>
                    <p className="text-sm font-semibold text-gray-900 dark:text-white truncate">
                      {dropoff || 'Mall of the North'}
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="p-6 flex-1 flex flex-col">
              <span className="font-mono text-xs font-semibold text-[#059669] dark:text-[#10B981]">
                Step 01
              </span>
              <h3 className="font-display text-lg font-bold text-gray-900 dark:text-white mt-1.5">
                Set your pickup &amp; destination
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed mt-2">
                Enter your address or tap popular hubs across Polokwane, Johannesburg, and Cape Town for instant upfront ZAR pricing.
              </p>
            </div>
          </article>

          <article className="flex flex-col border border-gray-200 dark:border-gray-800 rounded-2xl bg-gray-50/70 dark:bg-[#1F2937]/60 overflow-hidden">
            <div className="p-6 bg-gray-100/80 dark:bg-[#0F172A]/70 border-b border-gray-200 dark:border-gray-800 h-44 flex flex-col justify-between">
              <div className="flex items-center justify-between text-xs font-medium text-gray-500 dark:text-gray-400">
                <span>Boarding Verification</span>
                <ShieldCheck className="h-4 w-4 text-[#10B981]" />
              </div>
              <div className="rounded-xl bg-white dark:bg-[#111827] border border-gray-200 dark:border-gray-700 p-3.5 text-center">
                <p className="text-[11px] text-gray-500 dark:text-gray-400 mb-1">
                  Share this 4-digit PIN with your driver
                </p>
                <p className="font-mono text-3xl font-bold tracking-[0.28em] text-[#059669] dark:text-[#10B981]">
                  4829
                </p>
              </div>
            </div>
            <div className="p-6 flex-1 flex flex-col">
              <span className="font-mono text-xs font-semibold text-[#059669] dark:text-[#10B981]">
                Step 02
              </span>
              <h3 className="font-display text-lg font-bold text-gray-900 dark:text-white mt-1.5">
                Choose your ride &amp; verify PIN
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed mt-2">
                Pick Hatchback, Sedan, or SUV 6-Seater. Your trip only begins once the driver enters your matching 4-digit security PIN.
              </p>
            </div>
          </article>

          <article className="flex flex-col border border-gray-200 dark:border-gray-800 rounded-2xl bg-gray-50/70 dark:bg-[#1F2937]/60 overflow-hidden">
            <div className="p-6 bg-gray-100/80 dark:bg-[#0F172A]/70 border-b border-gray-200 dark:border-gray-800 h-44 flex flex-col justify-between">
              <div className="flex items-center justify-between text-xs font-medium text-gray-500 dark:text-gray-400">
                <span>Flexible Payment</span>
                <CreditCard className="h-4 w-4 text-[#10B981]" />
              </div>
              <div className="space-y-2 text-xs">
                <div className="rounded-lg bg-white dark:bg-[#111827] border border-gray-200 dark:border-gray-700 px-3 py-2 flex items-center justify-between">
                  <span className="text-gray-600 dark:text-gray-300">Visa / Mastercard / EFT</span>
                  <span className="font-mono font-semibold text-[#059669] dark:text-[#10B981]">Verified</span>
                </div>
                <div className="rounded-lg bg-white dark:bg-[#111827] border border-gray-200 dark:border-gray-700 px-3 py-2 flex items-center justify-between">
                  <span className="text-gray-600 dark:text-gray-300">Cash on arrival</span>
                  <span className="font-mono font-semibold text-gray-900 dark:text-white">ZAR</span>
                </div>
              </div>
            </div>
            <div className="p-6 flex-1 flex flex-col">
              <span className="font-mono text-xs font-semibold text-[#059669] dark:text-[#10B981]">
                Step 03
              </span>
              <h3 className="font-display text-lg font-bold text-gray-900 dark:text-white mt-1.5">
                Track live &amp; pay seamlessly
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed mt-2">
                Share your live GPS route link with loved ones and pay by card, Instant EFT, or cash once you arrive safely.
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
