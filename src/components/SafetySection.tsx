import { useState } from 'react';
import {
  AlertTriangle,
  BadgeCheck,
  Check,
  KeyRound,
  PhoneCall,
  Share2,
  ShieldCheck,
} from 'lucide-react';

type SafetyFeatureId = 'panic' | 'share' | 'pin' | 'verified';

interface SafetyFeature {
  id: SafetyFeatureId;
  icon: typeof ShieldCheck;
  title: string;
  summary: string;
  detail: string;
  previewTitle: string;
  previewRows: { label: string; value: string }[];
  actionLabel: string;
}

const SAFETY_FEATURES: SafetyFeature[] = [
  {
    id: 'panic',
    icon: AlertTriangle,
    title: '24/7 Emergency Panic Button',
    summary:
      'One tap alerts the BayLine response desk with your live GPS coordinates, vehicle registration, and route history.',
    detail:
      'Available during every active Hatchback, Sedan, and SUV 6-Seater trip. Automatically prepares an instant call to SAPS 10111 and shares your exact location pin with your emergency contacts.',
    previewTitle: 'In-Trip Emergency Response',
    previewRows: [
      { label: 'Emergency helpline', value: 'SAPS 10111 & BayLine Desk' },
      { label: 'Shared telemetry', value: 'Live GPS, vehicle reg, driver ID' },
      { label: 'Escalation window', value: '24/7 South Africa coverage' },
    ],
    actionLabel: 'Test Panic Alert Preview',
  },
  {
    id: 'share',
    icon: Share2,
    title: 'Live Trip Sharing',
    summary:
      'Send a single tracking link over WhatsApp or SMS so family and friends can follow your route until arrival.',
    detail:
      'Recipients do not need a BayLine account or app installed to watch your live trip progress, estimated arrival time, driver first name, and vehicle plate directly in any mobile browser.',
    previewTitle: 'WhatsApp & SMS Trip Link',
    previewRows: [
      { label: 'Recipient app needed', value: 'None (opens in browser)' },
      { label: 'Shared details', value: 'Live map, ETA, plate & driver name' },
      { label: 'Link expiry', value: 'Auto-closes when trip ends' },
    ],
    actionLabel: 'Preview Share Link',
  },
  {
    id: 'pin',
    icon: KeyRound,
    title: '4-Digit Ride Verification PIN',
    summary:
      'Every trip is locked with a unique PIN so drivers cannot start your ride until you confirm the exact right car.',
    detail:
      'When your driver pulls up, check the number plate and read your 4-digit PIN aloud. This simple step prevents accidental pickups at busy shopping malls, campus gates, and airport drop-offs.',
    previewTitle: 'Mandatory Start-Trip PIN',
    previewRows: [
      { label: 'Generated per trip', value: 'Unique 4-digit code' },
      { label: 'Where you see it', value: 'Top of Passenger App trip card' },
      { label: 'Who confirms first', value: 'Passenger reads code to driver' },
    ],
    actionLabel: 'Generate Sample PIN',
  },
  {
    id: 'verified',
    icon: BadgeCheck,
    title: 'Verified Drivers & Vehicles',
    summary:
      'Every driver passes valid Driver’s License, PrDP, and vehicle license disk checks before taking passengers.',
    detail:
      'We verify South African ID documents, Professional Driving Permits (PrDP), roadworthy certificates, and active license disks across every Hatchback, Sedan, and SUV 6-Seater.',
    previewTitle: 'Driver Onboarding Checks',
    previewRows: [
      { label: 'Licensing check', value: 'SA Driver’s License & valid PrDP' },
      { label: 'Vehicle check', value: 'Current license disk & roadworthy' },
      { label: 'Fleet inspection', value: 'Hatchback, Sedan & SUV 6-Seater' },
    ],
    actionLabel: 'Inspect Verification List',
  },
];

export function SafetySection() {
  const [activeId, setActiveId] = useState<SafetyFeatureId>('panic');
  const [feedback, setFeedback] = useState<string | null>(null);
  const [samplePin, setSamplePin] = useState('7342');

  const active = SAFETY_FEATURES.find((f) => f.id === activeId) ?? SAFETY_FEATURES[0];

  const handleSelectFeature = (id: SafetyFeatureId) => {
    setActiveId(id);
    setFeedback(null);
  };

  const handleAction = () => {
    if (active.id === 'panic') {
      setFeedback('Preview mode: No real alert was sent. During an active trip, GPS coordinates and vehicle details route immediately to the 24/7 response desk and SAPS 10111.');
    } else if (active.id === 'share') {
      setFeedback('Preview link generated: https://bayline-passenger.web.app/track/plk-8492 — expires automatically once you reach your destination.');
    } else if (active.id === 'pin') {
      const next = String(Math.floor(1000 + Math.random() * 9000));
      setSamplePin(next);
      setFeedback(`New sample verification PIN ready: ${next}. Your driver must enter this exact code before starting the trip.`);
    } else {
      setFeedback('All 4 mandatory compliance checks (SA ID, Driver’s License, active PrDP, and vehicle disk) are confirmed before account activation.');
    }
  };

  return (
    <section
      id="safety"
      className="py-20 lg:py-24 bg-[#111827] text-white border-b border-gray-800"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-14">
          <p className="text-sm font-semibold text-[#10B981] mb-2">
            Safety First
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Built around passenger trust on every kilometre.
          </h2>
          <p className="text-base text-gray-300 mt-3 leading-relaxed">
            Whether you are commuting across Polokwane, heading home through Johannesburg, or booking an airport ride in Cape Town, practical safety safeguards stay one tap away.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {SAFETY_FEATURES.map((feature) => {
              const Icon = feature.icon;
              const isSelected = activeId === feature.id;
              return (
                <button
                  key={feature.id}
                  type="button"
                  onClick={() => handleSelectFeature(feature.id)}
                  className={`text-left p-6 rounded-2xl border transition-colors cursor-pointer flex flex-col ${
                    isSelected
                      ? 'bg-[#1F2937] border-[#10B981]'
                      : 'bg-[#1F2937]/45 border-gray-800 hover:border-gray-600'
                  }`}
                >
                  <span
                    className={`h-10 w-10 rounded-lg flex items-center justify-center mb-4 ${
                      isSelected
                        ? 'bg-[#10B981] text-white'
                        : 'bg-gray-800 text-[#10B981]'
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="font-display text-lg font-bold text-white">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-gray-300 mt-2 leading-relaxed">
                    {feature.summary}
                  </p>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-5 flex flex-col justify-between p-6 sm:p-8 rounded-2xl bg-[#1F2937] border border-gray-700/80">
            <div>
              <div className="flex items-center justify-between gap-4 pb-5 border-b border-gray-700">
                <div>
                  <p className="text-xs font-medium text-[#10B981]">
                    Safety Feature Detail
                  </p>
                  <h3 className="font-display text-xl font-bold text-white mt-1">
                    {active.previewTitle}
                  </h3>
                </div>
                <ShieldCheck className="h-7 w-7 text-[#10B981] shrink-0" />
              </div>

              <p className="text-sm text-gray-300 leading-relaxed mt-5">
                {active.detail}
              </p>

              {active.id === 'pin' && (
                <div className="mt-5 p-4 rounded-xl bg-[#111827] border border-gray-700 flex items-center justify-between">
                  <span className="text-xs text-gray-400">Sample boarding PIN</span>
                  <span className="font-mono text-2xl font-bold tracking-[0.25em] text-[#10B981] tabular-nums">
                    {samplePin}
                  </span>
                </div>
              )}

              <dl className="mt-6 divide-y divide-gray-700/80 text-sm">
                {active.previewRows.map((row) => (
                  <div key={row.label} className="py-3 flex items-center justify-between gap-4">
                    <dt className="text-gray-400">{row.label}</dt>
                    <dd className="font-medium text-white text-right">{row.value}</dd>
                  </div>
                ))}
              </dl>

              {feedback && (
                <div
                  role="status"
                  className="mt-5 p-3.5 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-xs text-emerald-200 leading-relaxed flex items-start gap-2.5"
                >
                  <Check className="h-4 w-4 text-[#10B981] shrink-0 mt-0.5" />
                  <span>{feedback}</span>
                </div>
              )}
            </div>

            <div className="mt-7 pt-5 border-t border-gray-700 flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
              <button
                type="button"
                onClick={handleAction}
                className="h-11 px-5 rounded-lg bg-[#10B981] hover:bg-[#059669] text-sm font-semibold text-white transition-colors cursor-pointer whitespace-nowrap"
              >
                {active.actionLabel}
              </button>
              <a
                href="tel:10111"
                className="inline-flex items-center justify-center gap-1.5 text-xs font-medium text-gray-300 hover:text-white transition-colors py-2"
              >
                <PhoneCall className="h-3.5 w-3.5 text-[#10B981]" />
                SA Emergency: 10111
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
