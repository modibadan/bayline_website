import { useState } from 'react';
import { ArrowRight, Check, UserCheck } from 'lucide-react';
import { DRIVER_PORTAL_URL, IMAGES } from '../data/baylineData';

const DRIVER_BENEFITS = [
  {
    title: 'Keep more of every fare',
    description:
      'Low, transparent platform commission with weekly direct payouts to any South African bank account.',
  },
  {
    title: 'Drive on your own schedule',
    description:
      'Go online for peak morning commutes, airport drops, weekend events, or evening shifts in your Hatchback, Sedan, or SUV 6-Seater.',
  },
  {
    title: 'Register documents online',
    description:
      'Submit your SA Driver’s License, PrDP, vehicle license disk, and roadworthy certificate right from your phone.',
  },
];

export function DriveWithBayLine() {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section
      id="drive-with-bayline"
      className="py-20 lg:py-24 bg-white dark:bg-[#111827] border-b border-gray-100 dark:border-gray-800 transition-colors"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-[#1F2937] overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-7 p-8 sm:p-10 lg:p-12 flex flex-col justify-center">
            <p className="text-sm font-semibold text-[#059669] dark:text-[#10B981] mb-2">
              Drive with BayLine
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-gray-900 dark:text-white max-w-xl">
              Own a Hatchback, Sedan, or SUV 6-Seater? Earn on your terms.
            </h2>
            <p className="text-base text-gray-600 dark:text-gray-300 mt-4 leading-relaxed max-w-xl">
              Join local drivers across Polokwane, Johannesburg, Cape Town, and Limpopo connecting directly with verified passengers — without unfair surge penalties or complicated office queues.
            </p>

            <ul className="mt-8 space-y-4">
              {DRIVER_BENEFITS.map((benefit) => (
                <li key={benefit.title} className="flex items-start gap-3">
                  <span className="h-6 w-6 rounded-full bg-[#10B981]/15 text-[#059669] dark:text-[#10B981] flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="h-3.5 w-3.5" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-gray-900 dark:text-white">
                      {benefit.title}
                    </p>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mt-0.5 leading-relaxed">
                      {benefit.description}
                    </p>
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-9 flex flex-wrap items-center gap-5">
              <a
                href={DRIVER_PORTAL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="h-12 px-6 rounded-lg bg-[#10B981] hover:bg-[#059669] text-sm font-semibold text-white inline-flex items-center gap-2 transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981] focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#1F2937]"
              >
                Start Driving
                <ArrowRight className="h-4 w-4" />
              </a>
              <span className="text-xs text-gray-500 dark:text-gray-400">
                Requires valid SA License, PrDP &amp; vehicle disk
              </span>
            </div>
          </div>

          <div className="lg:col-span-5 relative min-h-[300px] lg:min-h-full bg-gray-200 dark:bg-gray-800">
            {!imgFailed ? (
              <img
                src={IMAGES.driver}
                alt="Smiling South African BayLine driver standing beside his clean modern sedan"
                referrerPolicy="no-referrer"
                onError={() => setImgFailed(true)}
                className="w-full h-full object-cover object-top"
              />
            ) : (
              <div className="w-full h-full bg-gradient-to-br from-emerald-900 to-[#111827] flex flex-col items-center justify-center gap-3 text-white p-8 text-center">
                <UserCheck className="h-10 w-10 text-[#10B981]" />
                <p className="font-display text-lg font-bold">BayLine Driver Partners</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
