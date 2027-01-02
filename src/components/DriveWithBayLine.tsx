import { ArrowRight, Check } from 'lucide-react';
import { DRIVER_PORTAL_URL, IMAGES } from '../data/baylineData';

const BENEFITS = [
  'Set your own hours across Polokwane, Johannesburg & Cape Town',
  'Keep more of every fare with transparent, low commissions',
  'Fast online document upload (License, PrDP & vehicle disk)',
  'Qualifying Hatchback, Sedan, and SUV 6-Seater vehicles welcome',
];

export function DriveWithBayLine() {
  return (
    <section
      id="drive-with-bayline"
      className="py-20 lg:py-24 bg-white dark:bg-[#111827] border-b border-gray-200 dark:border-gray-800 transition-colors"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-gray-50 dark:bg-[#1F2937] border border-gray-200 dark:border-gray-700/80 overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-5 relative bg-gray-200 dark:bg-gray-800 min-h-[300px]">
              <img
                src={IMAGES.driver}
                alt="Friendly verified BayLine driver standing beside a clean car in South Africa"
                className="w-full h-full object-cover object-top"
              />
            </div>

            <div className="lg:col-span-7 p-8 sm:p-10 lg:p-14 flex flex-col justify-center space-y-6">
              <div>
                <p className="text-sm font-semibold text-[#059669] dark:text-[#10B981] mb-2">
                  Drive with BayLine
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-gray-900 dark:text-white">
                  Earn on your own schedule with your car.
                </h2>
                <p className="text-base text-gray-600 dark:text-gray-300 mt-3 leading-relaxed max-w-xl">
                  We invite reliable Hatchback, Sedan, and SUV 6-Seater owners across South Africa to join BayLine, keep more of their fares, and register documents online in minutes.
                </p>
              </div>

              <ul className="space-y-3 text-sm sm:text-base text-gray-700 dark:text-gray-200">
                {BENEFITS.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-2.5">
                    <Check className="h-4 w-4 text-[#10B981] shrink-0 mt-1" />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-col sm:flex-row sm:items-center gap-4 pt-2">
                <a
                  href={DRIVER_PORTAL_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-12 px-6 rounded-lg bg-[#10B981] hover:bg-[#059669] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
                >
                  Start Driving
                  <ArrowRight className="h-4 w-4" />
                </a>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  Online approval via the BayLine Driver Portal
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
