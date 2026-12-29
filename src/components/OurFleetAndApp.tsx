import {
  ArrowRight,
  Check,
  CreditCard,
  MapPin,
  ShieldCheck,
  Smartphone,
  Users,
} from 'lucide-react';
import {
  DRIVER_PORTAL_URL,
  LOGO_IMAGE,
  PASSENGER_APP_URL,
  RIDE_OPTIONS,
  formatZar,
  type RideTypeId,
} from '../data/baylineData';

interface OurFleetAndAppProps {
  selectedRideId: RideTypeId;
  onSelectRide: (rideId: RideTypeId) => void;
}

const APP_PILLARS = [
  {
    icon: MapPin,
    title: 'Real-Time GPS & Fast Dispatch',
    description:
      'Matches you with the nearest verified BayLine Hatchback, Sedan, or SUV 6-Seater across Polokwane, Johannesburg, and Cape Town — with live ETA updates from pickup to arrival.',
  },
  {
    icon: CreditCard,
    title: 'Upfront ZAR Fares & Easy Payments',
    description:
      'Know the exact Rand price before you confirm your ride. Pay seamlessly with cash, South African bank cards, or Instant EFT, and receive instant digital trip receipts by email.',
  },
  {
    icon: ShieldCheck,
    title: 'Safety Built Into Every Trip',
    description:
      'Every driver passes valid Driver’s License, PrDP, and roadworthy checks. Rides start only after your 4-digit PIN is verified, backed by live trip sharing and a 24/7 emergency button.',
  },
  {
    icon: Smartphone,
    title: 'Instant Web App — Save Data & Storage',
    description:
      'No large Play Store download required. Open BayLine straight in Chrome on any phone, pin it to your home screen in seconds, and book reliably even on slower mobile connections.',
  },
];

export function OurFleetAndApp({ selectedRideId, onSelectRide }: OurFleetAndAppProps) {
  return (
    <section
      id="our-fleet"
      className="py-20 lg:py-24 bg-white dark:bg-[#111827] border-b border-gray-200 dark:border-gray-800 transition-colors"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 lg:mb-14">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#059669] dark:text-[#10B981] mb-2">
              Our Fleet &amp; App
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-gray-900 dark:text-white">
              One BayLine app. Three ways to ride across South Africa.
            </h2>
            <p className="text-base text-gray-600 dark:text-gray-400 mt-3 leading-relaxed">
              Every BayLine vehicle is cleanly branded, inspected for safety, and ready to book in seconds — from solo errands and business transfers to 6-seater group commutes.
            </p>
          </div>
          <p className="text-sm text-gray-500 dark:text-gray-400 whitespace-nowrap shrink-0">
            Transparent ZAR pricing
          </p>
        </div>

        {/* 3 Branded Vehicle Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-7 items-stretch">
          {RIDE_OPTIONS.map((option) => {
            const isSelected = selectedRideId === option.id;
            const displayName = option.id === 'suv' ? 'BayLine XL · SUV 6-Seater' : option.name;

            return (
              <article
                key={option.id}
                className={`flex flex-col rounded-2xl bg-gray-50 dark:bg-[#1F2937] overflow-hidden border transition-colors ${
                  isSelected
                    ? 'border-[#10B981] ring-1 ring-[#10B981]/35'
                    : 'border-gray-200 dark:border-gray-700/80'
                }`}
              >
                <div className="aspect-[16/9] w-full overflow-hidden bg-[#131B26]">
                  <img
                    src={option.image}
                    alt={option.imageAlt}
                    className="w-full h-full object-cover object-center transition-transform duration-300 hover:scale-[1.03]"
                  />
                </div>

                <div className="p-6 flex-1 flex flex-col">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="font-display text-xl font-bold text-gray-900 dark:text-white">
                        {displayName}
                      </h3>
                      <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                        {option.tagline}
                      </p>
                    </div>
                    <div className="text-right shrink-0">
                      <p className="text-[11px] text-gray-500 dark:text-gray-400">From</p>
                      <p className="font-mono text-lg font-bold text-[#059669] dark:text-[#10B981] tabular-nums">
                        {formatZar(option.minFare)}
                      </p>
                    </div>
                  </div>

                  <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed mt-4">
                    {option.description}
                  </p>

                  <div className="mt-4 pt-4 border-t border-gray-200/80 dark:border-gray-700/70 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-gray-600 dark:text-gray-300">
                    <span className="inline-flex items-center gap-1 font-medium">
                      <Users className="h-3.5 w-3.5 text-[#10B981]" />
                      {option.seats}
                    </span>
                    <span aria-hidden="true" className="text-gray-400">·</span>
                    <span>{option.luggage}</span>
                    <span aria-hidden="true" className="text-gray-400">·</span>
                    <span className="font-mono tabular-nums">
                      {formatZar(option.baseFare)} + R{option.perKm.toFixed(2)}/km
                    </span>
                  </div>

                  <ul className="mt-4 space-y-2 text-sm text-gray-700 dark:text-gray-200 flex-1">
                    {option.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <Check className="h-4 w-4 text-[#10B981] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <button
                    type="button"
                    onClick={() => onSelectRide(option.id)}
                    className={`mt-6 w-full h-11 px-4 rounded-lg text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-[#10B981] hover:bg-[#059669] text-white'
                        : 'bg-white dark:bg-[#111827] border border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white hover:border-[#10B981] hover:text-[#059669] dark:hover:text-[#10B981]'
                    }`}
                  >
                    {isSelected
                      ? `Estimate with ${option.shortName}`
                      : `Choose ${option.shortName}`}
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {/* More About the BayLine App */}
        <div className="mt-14 lg:mt-16 rounded-2xl bg-[#111827] dark:bg-[#0D1321] border border-gray-800 p-7 sm:p-10 text-white">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 pb-8 border-b border-gray-800">
            <div className="flex flex-col sm:flex-row sm:items-center gap-6 max-w-3xl">
              <img
                src={LOGO_IMAGE}
                alt="BayLine — Fast, Safe & Affordable Rides emblem with city route map"
                className="w-28 h-28 sm:w-32 sm:h-32 rounded-2xl object-cover ring-1 ring-emerald-500/30 shadow-lg shrink-0"
              />
              <div>
                <p className="text-sm font-semibold text-emerald-400 mb-2">
                  About the BayLine App
                </p>
                <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">
                  Built specifically for everyday South African commuters, students, and businesses.
                </h3>
                <p className="text-sm sm:text-base text-gray-300 mt-3 leading-relaxed">
                  Whether you’re heading to class at Turfloop, catching a flight at Polokwane, OR Tambo, or Cape Town International Airport, or running errands across town, BayLine puts safe, dependable transport one tap away.
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 shrink-0">
              <a
                href={PASSENGER_APP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="h-11 px-5 rounded-lg bg-[#10B981] hover:bg-[#059669] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
              >
                Open Passenger App
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href={DRIVER_PORTAL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="h-11 px-5 rounded-lg border border-gray-600 hover:border-emerald-400 text-white text-sm font-semibold inline-flex items-center justify-center transition-colors whitespace-nowrap"
              >
                Open Driver Portal
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 pt-8">
            {APP_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div key={pillar.title} className="space-y-2.5">
                  <div className="h-10 w-10 rounded-lg bg-emerald-500/15 text-emerald-400 flex items-center justify-center">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h4 className="font-display text-base font-bold text-white">
                    {pillar.title}
                  </h4>
                  <p className="text-sm text-gray-300 leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
