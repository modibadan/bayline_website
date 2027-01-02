import { useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  KeyRound,
  Share2,
  ShieldCheck,
  UserCheck,
} from 'lucide-react';

type PillarId = 'panic' | 'share' | 'pin' | 'verified';

const SAFETY_PILLARS: {
  id: PillarId;
  icon: typeof ShieldCheck;
  title: string;
  description: string;
  panelTitle: string;
  panelBody: string;
  actionLabel: string;
}[] = [
  {
    id: 'panic',
    icon: AlertTriangle,
    title: '24/7 In-App Emergency Panic Button',
    description:
      'Trigger immediate local safety dispatch with your exact live GPS coordinates, vehicle registration, and driver ID from any active trip screen.',
    panelTitle: 'Emergency Desk Ready',
    panelBody:
      'One tap opens a priority alert to BayLine’s 24/7 monitoring desk and prepares your live location packet for South African emergency responders.',
    actionLabel: 'Simulate Panic Alert Check',
  },
  {
    id: 'share',
    icon: Share2,
    title: 'Live Trip Sharing with Family & Friends',
    description:
      'Send a secure live-tracking link via WhatsApp or SMS so loved ones can follow your ride from pickup straight to your destination.',
    panelTitle: 'Shareable Route Link',
    panelBody:
      'Track links expire automatically when your trip is marked complete — giving your family peace of mind without exposing your location history.',
    actionLabel: 'Generate Sample Share Link',
  },
  {
    id: 'pin',
    icon: KeyRound,
    title: '4-Digit Ride Verification PIN',
    description:
      'Confirm you are stepping into the exact right BayLine vehicle. Drivers cannot start your trip until your unique 4-digit PIN is verified.',
    panelTitle: 'Boarding PIN Check',
    panelBody:
      'Read your private 4-digit code to the driver through the window before unlocking the door. Wrong vehicles can never initiate your trip.',
    actionLabel: 'Preview Sample PIN',
  },
  {
    id: 'verified',
    icon: UserCheck,
    title: 'Verified Drivers & Vehicle Checks',
    description:
      'Every driver holds a valid South African Driver’s License, active Professional Driving Permit (PrDP), and verified vehicle license disk.',
    panelTitle: 'Driver Compliance Checklist',
    panelBody:
      'Before accepting rides across Polokwane, Johannesburg, and Cape Town, every vehicle passes cleanliness, seat-safety, and roadworthy documentation checks.',
    actionLabel: 'View Compliance Checks',
  },
];

export function SafetySection() {
  const [activeId, setActiveId] = useState<PillarId>('panic');
  const [feedback, setFeedback] = useState<string | null>(null);

  const active =
    SAFETY_PILLARS.find((p) => p.id === activeId) ?? SAFETY_PILLARS[0];

  const handleAction = () => {
    if (activeId === 'panic') {
      setFeedback('Simulation complete: GPS coordinates, driver ID, and plate number are ready to transmit to our 24/7 safety desk.');
    } else if (activeId === 'share') {
      setFeedback('Preview link generated: https://bayline-passenger.web.app/track/plk-8492 — expires automatically once you reach your destination.');
    } else if (activeId === 'pin') {
      setFeedback('Sample trip PIN: 4829 — give this code only after confirming the car plate matches your booking screen.');
    } else {
      setFeedback('Verified on file: Valid SA Driver’s License · Active PrDP · Current Vehicle License Disk · Roadworthy Certificate.');
    }
  };

  return (
    <section
      id="safety"
      className="py-20 lg:py-24 bg-[#111827] text-white border-b border-gray-800"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12 lg:mb-14">
          <p className="text-sm font-semibold text-emerald-400 mb-2">
            Safety First
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Built-in safety on every trip, day and night.
          </h2>
          <p className="text-base text-gray-300 mt-3 leading-relaxed">
            Whether you’re commuting early in Polokwane, catching a late flight in Johannesburg, or crossing Cape Town at night, BayLine protects both passengers and drivers.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {SAFETY_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              const isActive = pillar.id === activeId;
              return (
                <button
                  key={pillar.id}
                  type="button"
                  onClick={() => {
                    setActiveId(pillar.id);
                    setFeedback(null);
                  }}
                  className={`text-left rounded-2xl p-6 border transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#1F2937] border-[#10B981] ring-1 ring-[#10B981]/30'
                      : 'bg-[#1F2937]/50 border-gray-800 hover:border-gray-600'
                  }`}
                >
                  <div
                    className={`h-10 w-10 rounded-lg flex items-center justify-center mb-4 ${
                      isActive
                        ? 'bg-[#10B981] text-white'
                        : 'bg-[#10B981]/15 text-emerald-400'
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-display text-base sm:text-lg font-bold text-white leading-snug">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-gray-300 mt-2 leading-relaxed">
                    {pillar.description}
                  </p>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-5 rounded-2xl bg-[#1F2937] border border-gray-700/80 p-6 sm:p-8 space-y-5">
            <div className="flex items-center justify-between gap-3 pb-4 border-b border-gray-700/80">
              <div>
                <p className="text-xs font-medium text-emerald-400">Interactive Safety Preview</p>
                <h3 className="font-display text-xl font-bold text-white mt-0.5">
                  {active.panelTitle}
                </h3>
              </div>
              <ShieldCheck className="h-6 w-6 text-[#10B981] shrink-0" />
            </div>

            <p className="text-sm text-gray-200 leading-relaxed">
              {active.panelBody}
            </p>

            <ul className="space-y-2.5 text-xs text-gray-300 pt-1">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-[#10B981] shrink-0" />
                <span>Valid SA Driver’s License &amp; active PrDP required</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-[#10B981] shrink-0" />
                <span>Valid vehicle license disk &amp; roadworthy inspection</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-[#10B981] shrink-0" />
                <span>24/7 South African emergency monitoring desk</span>
              </li>
            </ul>

            <button
              type="button"
              onClick={handleAction}
              className="w-full h-11 px-5 rounded-lg bg-[#10B981] hover:bg-[#059669] text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              {active.actionLabel}
            </button>

            {feedback && (
              <div className="rounded-lg bg-[#111827] border border-emerald-500/40 p-3.5 text-xs text-emerald-200 leading-relaxed">
                {feedback}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
