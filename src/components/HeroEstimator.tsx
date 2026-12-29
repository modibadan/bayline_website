import { useMemo, useRef, useState } from 'react';
import { ArrowRight, ArrowUpDown, Car, Clock, MapPin, Navigation, Sparkles, Users } from 'lucide-react';
import { HeroStringLights, NewYearCountdown } from './FestiveDecor';
import {
  CITIES,
  IMAGES,
  PASSENGER_APP_URL,
  RIDE_OPTIONS,
  SA_LANDMARKS,
  calculateFareEstimate,
  formatZar,
  type CityId,
  type RideTypeId,
} from '../data/baylineData';

interface HeroEstimatorProps {
  activeCity: CityId;
  pickup: string;
  dropoff: string;
  rideType: RideTypeId;
  onCityChange: (city: CityId) => void;
  onPickupChange: (val: string) => void;
  onDropoffChange: (val: string) => void;
  onRideTypeChange: (val: RideTypeId) => void;
}

export function HeroEstimator({
  activeCity,
  pickup,
  dropoff,
  rideType,
  onCityChange,
  onPickupChange,
  onDropoffChange,
  onRideTypeChange,
}: HeroEstimatorProps) {
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [activeField, setActiveField] = useState<'pickup' | 'dropoff' | null>(null);
  const pickupRef = useRef<HTMLInputElement>(null);
  const dropoffRef = useRef<HTMLInputElement>(null);

  const cityConfig = useMemo(
    () => CITIES.find((c) => c.id === activeCity) ?? CITIES[0],
    [activeCity]
  );

  const estimate = useMemo(
    () => calculateFareEstimate(pickup, dropoff, rideType),
    [pickup, dropoff, rideType]
  );

  const selectedRide = useMemo(
    () => RIDE_OPTIONS.find((r) => r.id === rideType) ?? RIDE_OPTIONS[0],
    [rideType]
  );

  const filteredLandmarks = (query: string) => {
    const q = query.trim().toLowerCase();
    const cityFirst = [
      ...SA_LANDMARKS.filter((l) => l.city === activeCity),
      ...SA_LANDMARKS.filter((l) => l.city !== activeCity),
    ];
    if (!q) return cityFirst.slice(0, 6);
    const matches = cityFirst.filter(
      (l) =>
        l.name.toLowerCase().includes(q) ||
        l.area.toLowerCase().includes(q) ||
        l.cityLabel.toLowerCase().includes(q)
    );
    return matches.length > 0 ? matches.slice(0, 6) : cityFirst.slice(0, 5);
  };

  const handleSwap = () => {
    const nextPickup = dropoff;
    const nextDropoff = pickup;
    onPickupChange(nextPickup);
    onDropoffChange(nextDropoff);
  };

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-[#111827] text-white"
    >
      {/* Background image with measured scrim for WCAG AA+ readability */}
      <div className="absolute inset-0">
        {!heroImgFailed ? (
          <img
            src={IMAGES.hero}
            alt="Modern sedan driving along a sunlit tree-lined avenue in South Africa at golden hour"
            referrerPolicy="no-referrer"
            onError={() => setHeroImgFailed(true)}
            className="w-full h-full object-cover object-center"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-[#0F172A] via-[#111827] to-[#064E3B]" />
        )}
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#0B1120]/92 via-[#111827]/78 to-[#111827]/55"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#111827]/85 via-transparent to-[#111827]/35"
          aria-hidden="true"
        />
      </div>

      <HeroStringLights />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-14 sm:pt-24 sm:pb-20 lg:pt-28 lg:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left column: Value Proposition */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-2">
              <p className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-amber-200/95">
                <Sparkles className="h-3.5 w-3.5 text-amber-300 shrink-0" />
                <span>Season&apos;s Greetings — wishing you safe, joyful festive travels into 2027</span>
              </p>
              <p className="text-sm font-medium text-emerald-400 tracking-wide">
                Polokwane · Johannesburg · Cape Town · Across South Africa
              </p>
            </div>

            <h1 className="font-display text-[clamp(2.25rem,4.4vw,3.75rem)] font-extrabold leading-[1.08] tracking-tight text-white max-w-2xl">
              Fast, Safe &amp; Affordable Rides Across South Africa.
            </h1>

            <p className="text-base sm:text-lg text-gray-200 leading-relaxed max-w-xl">
              Book reliable Hatchback, Sedan, or SUV 6-Seater rides across Polokwane, Johannesburg, Cape Town, and beyond. Transparent ZAR pricing, live GPS tracking, and built-in passenger safety.
            </p>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-1 text-sm text-gray-300">
              <span>Upfront ZAR fares</span>
              <span aria-hidden="true" className="text-gray-500">·</span>
              <span>4-digit PIN verification</span>
              <span aria-hidden="true" className="text-gray-500">·</span>
              <span>Cash, card &amp; Instant EFT</span>
            </div>

            <div className="pt-1">
              <NewYearCountdown />
            </div>

            <div className="pt-2">
              <p className="text-xs text-gray-400 mb-2.5">
                Popular routes in {cityConfig.name}
              </p>
              <div className="flex flex-wrap gap-2">
                {cityConfig.popularRoutes.map((route) => {
                  const isActive = pickup === route.from && dropoff === route.to;
                  return (
                    <button
                      key={route.label}
                      type="button"
                      onClick={() => {
                        onPickupChange(route.from);
                        onDropoffChange(route.to);
                      }}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap ${
                        isActive
                          ? 'bg-[#10B981] border-[#10B981] text-white'
                          : 'bg-white/10 border-white/20 text-gray-100 hover:bg-white/20'
                      }`}
                    >
                      {route.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right column: Interactive Quick Fare Estimator */}
          <div className="lg:col-span-5">
            <div className="bg-white dark:bg-[#1F2937] text-gray-900 dark:text-gray-100 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-2xl shadow-black/25 p-5 sm:p-6">
              <div className="flex items-baseline justify-between gap-4 mb-4">
                <div>
                  <h2 className="font-display text-lg font-bold tracking-tight text-gray-900 dark:text-white">
                    Quick Fare Estimator
                  </h2>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                    Instant ZAR estimate across South Africa
                  </p>
                </div>
                <span className="text-xs font-mono font-medium text-[#059669] dark:text-[#10B981] tabular-nums whitespace-nowrap">
                  {estimate.distanceKm.toFixed(1)} km
                </span>
              </div>

              {/* City switcher tabs */}
              <div
                role="tablist"
                aria-label="Select South African city"
                className="grid grid-cols-3 gap-1 p-1 rounded-lg bg-gray-100 dark:bg-[#111827] border border-gray-200/80 dark:border-gray-700 mb-4"
              >
                {CITIES.map((city) => {
                  const active = activeCity === city.id;
                  return (
                    <button
                      key={city.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => onCityChange(city.id)}
                      className={`py-1.5 px-2 rounded-md text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                        active
                          ? 'bg-white dark:bg-[#1F2937] text-[#059669] dark:text-[#10B981] shadow-xs'
                          : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
                      }`}
                    >
                      {city.shortName}
                    </button>
                  );
                })}
              </div>

              <div className="relative space-y-3">
                {/* Pickup input */}
                <div className="relative">
                  <label
                    htmlFor="pickup-input"
                    className="block text-xs font-medium text-gray-600 dark:text-gray-300 mb-1"
                  >
                    Pickup location
                  </label>
                  <div className="relative flex items-center">
                    <MapPin className="absolute left-3 h-4 w-4 text-[#10B981] pointer-events-none" />
                    <input
                      ref={pickupRef}
                      id="pickup-input"
                      type="text"
                      value={pickup}
                      onFocus={() => setActiveField('pickup')}
                      onBlur={() => setTimeout(() => setActiveField((f) => (f === 'pickup' ? null : f)), 160)}
                      onChange={(e) => onPickupChange(e.target.value)}
                      placeholder={`e.g. ${cityConfig.defaultPickup}`}
                      className="w-full h-11 pl-9 pr-10 rounded-lg bg-gray-50 dark:bg-[#111827] border border-gray-200 dark:border-gray-700 text-sm text-gray-900 dark:text-white placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#10B981] focus:border-transparent"
                      autoComplete="off"
                    />
                  </div>
                  {activeField === 'pickup' && (
                    <ul
                      role="listbox"
                      aria-label="Pickup landmark suggestions"
                      className="absolute z-20 left-0 right-0 mt-1 max-h-52 overflow-auto rounded-lg bg-white dark:bg-[#111827] border border-gray-200 dark:border-gray-700 shadow-lg py-1"
                    >
                      {filteredLandmarks(pickup).map((lm) => (
                        <li key={lm.name}>
                          <button
                            type="button"
                            onMouseDown={(e) => {
                              e.preventDefault();
                              onPickupChange(lm.name);
                              setActiveField(null);
                              dropoffRef.current?.focus();
                            }}
                            className="w-full px-3 py-2 text-left text-sm hover:bg-gray-100 dark:hover:bg-gray-800 flex items-center justify-between gap-2 cursor-pointer"
                          >
                            <span className="font-medium text-gray-900 dark:text-gray-100 truncate">
                              {lm.name}
                            </span>
                            <span className="text-xs text-gray-500 dark:text-gray-400 whitespace-nowrap shrink-0">
                              {lm.cityLabel}
                            </span>
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                {/* Drop-off input */}
                <div className="relative">
                  <div className="flex items-center justify-between mb-1">
                    <label
                      htmlFor="dropoff-input"
                      className="block text-xs font-medium text-gray-600 dark:text-gray-300"
                    >
                      Drop-off destination
                    </label>
                    <button
                      type="button"
                      onClick={handleSwap}
                      className="inline-flex items-center gap-1 text-xs font-medium text-gray-500 dark:text-gray-400 hover:text-[#10B981] transition-colors cursor-pointer"
                      aria-label="Swap pickup and drop-off locations"
                    >
                      <ArrowUpDown className="h-3 w-3" />
                      Swap
                    </button>
                  </div>
                  <div className="relative flex items-center">
                    <Navigation className="absolute left-3 h-4 w-4 text-gray-500 dark:text-gray-400 pointer-events-none" />
                    <input
                      ref={dropoffRef}
                      id="dropoff-input"
                      type="text"
                      value={dropoff}
                      onFocus={() => setActiveField('dropoff')}
                      onBlur={() => setTimeout(() => setActiveField((f) => (f === 'dropoff' ? null : f)), 160)}
                      onChange={(e) => onDropoffChange(e.target.value)}
                      placeholder={`e.g. ${cityConfig.defaultDropoff}`}
                      className="w-full h-11 pl-9 pr-4 rounded-lg bg-gray-50 dark:bg-[#111827] border border-gray-200 dark:border-gray-700 text-sm text-gray-900 dark:text-white placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#10B981] focus:border-transparent"
                      autoComplete="off"
                    />
                  </div>
                  {activeField === 'dropoff' && (
                    <ul
                      role="listbox"
                      aria-label="Drop-off landmark suggestions"
                      className="absolute z-20 left-0 right-0 mt-1 max-h-52 overflow-auto rounded-lg bg-white dark:bg-[#111827] border border-gray-200 dark:border-gray-700 shadow-lg py-1"
                    >
                      {filteredLandmarks(dropoff).map((lm) => (
                        <li key={lm.name}>
                          <button
                            type="button"
                            onMouseDown={(e) => {
                              e.preventDefault();
                              onDropoffChange(lm.name);
                              setActiveField(null);
                            }}
                            className="w-full px-3 py-2 text-left text-sm hover:bg-gray-100 dark:hover:bg-gray-800 flex items-center justify-between gap-2 cursor-pointer"
                          >
                            <span className="font-medium text-gray-900 dark:text-gray-100 truncate">
                              {lm.name}
                            </span>
                            <span className="text-xs text-gray-500 dark:text-gray-400 whitespace-nowrap shrink-0">
                              {lm.cityLabel}
                            </span>
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>

              {/* Ride Type segmented selector */}
              <div className="mt-4">
                <p className="text-xs font-medium text-gray-600 dark:text-gray-300 mb-1.5">
                  Choose ride type
                </p>
                <div
                  role="radiogroup"
                  aria-label="Ride type"
                  className="grid grid-cols-3 gap-1 p-1 rounded-lg bg-gray-100 dark:bg-[#111827] border border-gray-200/80 dark:border-gray-700"
                >
                  {RIDE_OPTIONS.map((option) => {
                    const active = rideType === option.id;
                    return (
                      <button
                        key={option.id}
                        type="button"
                        role="radio"
                        aria-checked={active}
                        onClick={() => onRideTypeChange(option.id)}
                        className={`py-2 px-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                          active
                            ? 'bg-white dark:bg-[#1F2937] text-[#059669] dark:text-[#10B981] shadow-sm'
                            : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
                        }`}
                      >
                        {option.shortName}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Instant ZAR Fare Display */}
              <div className="mt-5 pt-4 border-t border-gray-200 dark:border-gray-700">
                <div className="flex items-end justify-between gap-4">
                  <div>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      Estimated trip fare
                    </p>
                    <p className="font-mono text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white tabular-nums tracking-tight mt-0.5">
                      {formatZar(estimate.lowZar)} – {formatZar(estimate.highZar)}
                    </p>
                  </div>
                  <div className="text-right text-xs text-gray-500 dark:text-gray-400 space-y-1 shrink-0">
                    <div className="inline-flex items-center gap-1 font-medium text-gray-700 dark:text-gray-200">
                      <Clock className="h-3.5 w-3.5 text-[#10B981]" />
                      <span className="tabular-nums">{estimate.durationMin} min trip</span>
                    </div>
                    <div className="flex items-center justify-end gap-1">
                      {rideType === 'suv' ? (
                        <Users className="h-3.5 w-3.5" />
                      ) : (
                        <Car className="h-3.5 w-3.5" />
                      )}
                      <span className="tabular-nums">
                        Pickup ~{estimate.etaMin} min
                      </span>
                    </div>
                  </div>
                </div>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
                  {selectedRide.name} · {selectedRide.seats} · {selectedRide.vehicleExamples}
                </p>
              </div>

              <a
                href={PASSENGER_APP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 w-full h-12 px-5 rounded-lg bg-[#10B981] hover:bg-[#059669] text-white font-semibold text-sm inline-flex items-center justify-center gap-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981] focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#1F2937]"
              >
                Book Now in App
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
