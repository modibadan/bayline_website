import { ArrowRight, Briefcase, Check, GraduationCap, Mail, Receipt, Users } from 'lucide-react';
import {
  IMAGES,
  PASSENGER_APP_URL,
  calculateFareEstimate,
  formatZar,
  type CityId,
  type RideTypeId,
} from '../data/baylineData';

interface BusinessStudentSectionProps {
  onLoadRouteInEstimator: (params: {
    city: CityId;
    pickup: string;
    dropoff: string;
    rideType: RideTypeId;
  }) => void;
}

export function BusinessStudentSection({
  onLoadRouteInEstimator,
}: BusinessStudentSectionProps) {
  const ulToCbd = calculateFareEstimate('University of Limpopo', 'Polokwane CBD', 'suv');
  const ulToMall = calculateFareEstimate('University of Limpopo', 'Mall of the North', 'suv');
  const cbdToAirport = calculateFareEstimate('Polokwane CBD', 'Polokwane International Airport', 'sedan');
  const mallToAirport = calculateFareEstimate('Mall of the North', 'Polokwane International Airport', 'suv');

  const campusRoutes = [
    {
      label: 'Turfloop (Mankweng) to Polokwane CBD',
      from: 'University of Limpopo',
      to: 'Polokwane CBD',
      total: ulToCbd.exactZar,
      perPerson: Math.ceil(ulToCbd.exactZar / 6),
      distanceKm: ulToCbd.distanceKm,
    },
    {
      label: 'Turfloop (Mankweng) to Mall of the North',
      from: 'University of Limpopo',
      to: 'Mall of the North',
      total: ulToMall.exactZar,
      perPerson: Math.ceil(ulToMall.exactZar / 6),
      distanceKm: ulToMall.distanceKm,
    },
  ];

  const corporateRoutes = [
    {
      label: 'Polokwane CBD to Polokwane Airport',
      from: 'Polokwane CBD',
      to: 'Polokwane International Airport',
      fare: cbdToAirport.exactZar,
      durationMin: cbdToAirport.durationMin,
      rideType: 'sedan' as RideTypeId,
      classLabel: 'Sedan',
    },
    {
      label: 'Mall of the North to Polokwane Airport',
      from: 'Mall of the North',
      to: 'Polokwane International Airport',
      fare: mallToAirport.exactZar,
      durationMin: mallToAirport.durationMin,
      rideType: 'suv' as RideTypeId,
      classLabel: 'BayLine XL',
    },
  ];

  return (
    <section
      id="business-student-rides"
      className="py-20 lg:py-24 bg-gray-50 dark:bg-[#0D1321] border-b border-gray-200 dark:border-gray-800 transition-colors"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12 lg:mb-14">
          <p className="text-sm font-semibold text-[#059669] dark:text-[#10B981] mb-2">
            Specialized Polokwane Solutions
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-gray-900 dark:text-white">
            Business, Student &amp; Campus Rides.
          </h2>
          <p className="text-base text-gray-600 dark:text-gray-400 mt-3 leading-relaxed">
            Built around Polokwane’s busiest daily corridors — from group student trips out of Mankweng to dependable, receipted airport transfers for local teams.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          {/* University of Limpopo & Student Commutes */}
          <article className="flex flex-col rounded-2xl bg-white dark:bg-[#1F2937] border border-gray-200 dark:border-gray-700/80 overflow-hidden">
            <div className="aspect-[16/10] w-full overflow-hidden bg-gray-200 dark:bg-gray-800">
              <img
                src="/assets/aistudio/ad8f38c6-0797-4344-8922-65eaad0d6a0f_f5617faa.jpg"
                alt="Students walking past a white green-striped SUV at the University of Limpopo entrance gate"
                className="w-full h-full object-cover object-[center_28%] transition-transform duration-300 hover:scale-[1.02]"
              />
            </div>

            <div className="p-6 sm:p-8 flex-1 flex flex-col">
              <div className="flex items-center gap-3 mb-4">
                <div className="h-10 w-10 rounded-lg bg-[#10B981]/12 text-[#059669] dark:text-[#10B981] flex items-center justify-center shrink-0">
                  <GraduationCap className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-gray-900 dark:text-white leading-snug">
                    University of Limpopo (Turfloop) &amp; Student Commutes
                  </h3>
                </div>
              </div>

              <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 leading-relaxed">
                Safe group rides in <span className="font-semibold text-gray-900 dark:text-white">BayLine XL (SUV 6-Seater)</span> connecting <span className="font-medium text-gray-900 dark:text-gray-100">Mankweng</span>, <span className="font-medium text-gray-900 dark:text-gray-100">Polokwane CBD</span>, and <span className="font-medium text-gray-900 dark:text-gray-100">Mall of the North</span>. Travel together with classmates and split one transparent ZAR fare six ways.
              </p>

              <ul className="mt-5 space-y-2.5 text-sm text-gray-700 dark:text-gray-200">
                <li className="flex items-start gap-2.5">
                  <Check className="h-4 w-4 text-[#10B981] shrink-0 mt-0.5" />
                  <span>Room for up to 6 students plus backpacks and groceries</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="h-4 w-4 text-[#10B981] shrink-0 mt-0.5" />
                  <span>4-digit PIN verification and live trip sharing with family</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="h-4 w-4 text-[#10B981] shrink-0 mt-0.5" />
                  <span>Ideal for weekend runs, exams, and late-afternoon lectures</span>
                </li>
              </ul>

              <div className="mt-6 pt-5 border-t border-gray-100 dark:border-gray-700/80 space-y-3">
                <p className="text-xs font-semibold text-gray-500 dark:text-gray-400">
                  Popular BayLine XL student routes (est. 6-way split)
                </p>
                {campusRoutes.map((route) => (
                  <div
                    key={route.label}
                    className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 py-2.5 px-3.5 rounded-lg bg-gray-50 dark:bg-[#111827]/70 border border-gray-200/70 dark:border-gray-700/60"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-gray-900 dark:text-white truncate">
                        {route.label}
                      </p>
                      <button
                        type="button"
                        onClick={() =>
                          onLoadRouteInEstimator({
                            city: 'polokwane',
                            pickup: route.from,
                            dropoff: route.to,
                            rideType: 'suv',
                          })
                        }
                        className="text-xs font-medium text-[#059669] dark:text-[#10B981] hover:underline cursor-pointer mt-0.5"
                      >
                        Load in fare estimator ({route.distanceKm.toFixed(1)} km)
                      </button>
                    </div>
                    <div className="text-left sm:text-right shrink-0">
                      <p className="font-mono text-sm font-bold text-[#059669] dark:text-[#10B981] tabular-nums inline-flex items-center gap-1">
                        <Users className="h-3.5 w-3.5" />
                        ~{formatZar(route.perPerson)} / student
                      </p>
                      <p className="font-mono text-[11px] text-gray-500 dark:text-gray-400 tabular-nums">
                        {formatZar(route.total)} full vehicle
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 pt-1">
                <a
                  href={PASSENGER_APP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full h-11 px-5 rounded-lg bg-[#10B981] hover:bg-[#059669] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981] focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#1F2937]"
                >
                  Book BayLine XL Campus Ride
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </article>

          {/* Corporate & Staff Transport */}
          <article className="flex flex-col rounded-2xl bg-white dark:bg-[#1F2937] border border-gray-200 dark:border-gray-700/80 overflow-hidden">
            <div className="aspect-[16/10] w-full overflow-hidden bg-[#131B26]">
              <img
                src={IMAGES.sedan}
                alt="White BayLine Sedan with green BayLine door branding for Polokwane corporate staff transport and airport transfers"
                className="w-full h-full object-cover object-center transition-transform duration-300 hover:scale-[1.02]"
              />
            </div>

            <div className="p-6 sm:p-8 flex-1 flex flex-col">
              <div className="flex items-center gap-3 mb-4">
                <div className="h-10 w-10 rounded-lg bg-[#10B981]/12 text-[#059669] dark:text-[#10B981] flex items-center justify-center shrink-0">
                  <Briefcase className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-gray-900 dark:text-white leading-snug">
                    Corporate &amp; Staff Transport
                  </h3>
                </div>
              </div>

              <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 leading-relaxed">
                Reliable <span className="font-medium text-gray-900 dark:text-gray-100">Polokwane International Airport transfers</span> and daily staff commutes with <span className="font-semibold text-gray-900 dark:text-white">receipted business trips</span> and instant email invoices sent directly to your finance team.
              </p>

              <ul className="mt-5 space-y-2.5 text-sm text-gray-700 dark:text-gray-200">
                <li className="flex items-start gap-2.5">
                  <Receipt className="h-4 w-4 text-[#10B981] shrink-0 mt-0.5" />
                  <span>Instant itemized email invoices after every completed trip</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="h-4 w-4 text-[#10B981] shrink-0 mt-0.5" />
                  <span>On-time executive Sedan and BayLine XL airport pickups</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="h-4 w-4 text-[#10B981] shrink-0 mt-0.5" />
                  <span>Vetted PrDP-licensed drivers and clean, air-conditioned vehicles</span>
                </li>
              </ul>

              <div className="mt-6 pt-5 border-t border-gray-100 dark:border-gray-700/80 space-y-3">
                <p className="text-xs font-semibold text-gray-500 dark:text-gray-400">
                  Polokwane airport &amp; corporate corridors
                </p>
                {corporateRoutes.map((route) => (
                  <div
                    key={route.label}
                    className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 py-2.5 px-3.5 rounded-lg bg-gray-50 dark:bg-[#111827]/70 border border-gray-200/70 dark:border-gray-700/60"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-gray-900 dark:text-white truncate">
                        {route.label}
                      </p>
                      <button
                        type="button"
                        onClick={() =>
                          onLoadRouteInEstimator({
                            city: 'polokwane',
                            pickup: route.from,
                            dropoff: route.to,
                            rideType: route.rideType,
                          })
                        }
                        className="text-xs font-medium text-[#059669] dark:text-[#10B981] hover:underline cursor-pointer mt-0.5"
                      >
                        Load in fare estimator ({route.classLabel})
                      </button>
                    </div>
                    <div className="text-left sm:text-right shrink-0">
                      <p className="font-mono text-sm font-bold text-gray-900 dark:text-white tabular-nums">
                        {formatZar(route.fare)}
                      </p>
                      <p className="font-mono text-[11px] text-gray-500 dark:text-gray-400 tabular-nums">
                        ~{route.durationMin} min · email invoice
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 pt-1 grid grid-cols-1 sm:grid-cols-2 gap-3">
                <a
                  href={PASSENGER_APP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-11 px-4 rounded-lg bg-[#10B981] hover:bg-[#059669] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981] focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#1F2937]"
                >
                  Book Business Trip
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href="mailto:support@bayline.co.za?subject=Corporate%20%26%20Staff%20Transport%20Enquiry"
                  className="h-11 px-4 rounded-lg border border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white hover:border-[#10B981] hover:text-[#059669] dark:hover:text-[#10B981] text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981]"
                >
                  <Mail className="h-4 w-4" />
                  Request Account
                </a>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
