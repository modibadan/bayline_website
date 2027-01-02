import { useEffect, useState, type FormEvent } from 'react';
import {
  CheckCircle2,
  Clock,
  CreditCard,
  MapPin,
  Navigation,
  Share2,
  ShieldCheck,
  X,
} from 'lucide-react';
import {
  RIDE_OPTIONS,
  calculateFareEstimate,
  formatZar,
  type RideTypeId,
} from '../data/baylineData';

function useModalEffects(isOpen: boolean, onClose: () => void) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);
}

interface PassengerModalProps {
  isOpen: boolean;
  pickup: string;
  dropoff: string;
  rideType: RideTypeId;
  onPickupChange: (v: string) => void;
  onDropoffChange: (v: string) => void;
  onRideTypeChange: (v: RideTypeId) => void;
  onClose: () => void;
}

const PAYMENT_METHODS = ['Cash', 'Bank Card', 'Instant EFT', 'BayLine Wallet'] as const;

export function PassengerAppModal({
  isOpen,
  pickup,
  dropoff,
  rideType,
  onPickupChange,
  onDropoffChange,
  onRideTypeChange,
  onClose,
}: PassengerModalProps) {
  const [payment, setPayment] = useState<(typeof PAYMENT_METHODS)[number]>('Cash');
  const [bookedPin, setBookedPin] = useState<string | null>(null);
  const [linkCopied, setLinkCopied] = useState(false);

  useModalEffects(isOpen, onClose);

  useEffect(() => {
    if (!isOpen) {
      setBookedPin(null);
      setLinkCopied(false);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const estimate = calculateFareEstimate(pickup, dropoff, rideType);
  const option = RIDE_OPTIONS.find((r) => r.id === rideType) ?? RIDE_OPTIONS[0];
  const totalZar = estimate.exactZar;

  const handleConfirm = (e: FormEvent) => {
    e.preventDefault();
    if (!pickup.trim() || !dropoff.trim()) return;
    setBookedPin(String(Math.floor(1000 + Math.random() * 9000)));
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="passenger-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-lg rounded-2xl bg-white dark:bg-[#1F2937] text-gray-900 dark:text-gray-100 border border-gray-200 dark:border-gray-700 shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
        <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between gap-4">
          <div>
            <h2 id="passenger-modal-title" className="font-display text-lg font-bold text-gray-900 dark:text-white">
              BayLine Passenger App
            </h2>
            <p className="text-xs text-gray-500 dark:text-gray-400">
              Interactive booking preview · Polokwane, Joburg &amp; Cape Town
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close passenger app dialog"
            className="h-9 w-9 inline-flex items-center justify-center rounded-lg text-gray-500 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-800 cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto">
          {!bookedPin ? (
            <form onSubmit={handleConfirm} className="space-y-4">
              <div className="grid grid-cols-1 gap-3">
                <div>
                  <label htmlFor="modal-pickup" className="block text-xs font-medium text-gray-600 dark:text-gray-300 mb-1">
                    Pickup
                  </label>
                  <div className="relative flex items-center">
                    <MapPin className="absolute left-3 h-4 w-4 text-[#10B981]" />
                    <input
                      id="modal-pickup"
                      type="text"
                      required
                      value={pickup}
                      onChange={(e) => onPickupChange(e.target.value)}
                      className="w-full h-11 pl-9 pr-3 rounded-lg bg-gray-50 dark:bg-[#111827] border border-gray-200 dark:border-gray-700 text-sm focus:outline-none focus:ring-2 focus:ring-[#10B981]"
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="modal-dropoff" className="block text-xs font-medium text-gray-600 dark:text-gray-300 mb-1">
                    Drop-off
                  </label>
                  <div className="relative flex items-center">
                    <Navigation className="absolute left-3 h-4 w-4 text-gray-500 dark:text-gray-400" />
                    <input
                      id="modal-dropoff"
                      type="text"
                      required
                      value={dropoff}
                      onChange={(e) => onDropoffChange(e.target.value)}
                      className="w-full h-11 pl-9 pr-3 rounded-lg bg-gray-50 dark:bg-[#111827] border border-gray-200 dark:border-gray-700 text-sm focus:outline-none focus:ring-2 focus:ring-[#10B981]"
                    />
                  </div>
                </div>
              </div>

              <div>
                <p className="text-xs font-medium text-gray-600 dark:text-gray-300 mb-1.5">
                  Ride option
                </p>
                <div className="grid grid-cols-3 gap-1 p-1 rounded-lg bg-gray-100 dark:bg-[#111827]">
                  {RIDE_OPTIONS.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => onRideTypeChange(opt.id)}
                      className={`py-2 px-1 rounded-md text-xs font-semibold cursor-pointer transition-colors ${
                        rideType === opt.id
                          ? 'bg-white dark:bg-[#1F2937] text-[#059669] dark:text-[#10B981] shadow-xs'
                          : 'text-gray-600 dark:text-gray-400'
                      }`}
                    >
                      {opt.shortName}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-xs font-medium text-gray-600 dark:text-gray-300 mb-1.5 flex items-center gap-1.5">
                  <CreditCard className="h-3.5 w-3.5" />
                  Payment method
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {PAYMENT_METHODS.map((method) => (
                    <button
                      key={method}
                      type="button"
                      onClick={() => setPayment(method)}
                      className={`py-2 px-3 rounded-lg text-xs font-semibold border cursor-pointer transition-colors ${
                        payment === method
                          ? 'border-[#10B981] bg-[#10B981]/10 text-[#059669] dark:text-[#10B981]'
                          : 'border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:border-gray-300 dark:hover:border-gray-600'
                      }`}
                    >
                      {method}
                    </button>
                  ))}
                </div>
              </div>

              <div className="p-4 rounded-xl bg-gray-50 dark:bg-[#111827] border border-gray-200 dark:border-gray-700 flex items-center justify-between">
                <div>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    {option.name} · {estimate.distanceKm.toFixed(1)} km · ~{estimate.durationMin} min
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                    Includes 4-digit ride verification PIN
                  </p>
                </div>
                <p className="font-mono text-2xl font-bold text-gray-900 dark:text-white tabular-nums">
                  {formatZar(totalZar)}
                </p>
              </div>

              <button
                type="submit"
                className="w-full h-12 rounded-lg bg-[#10B981] hover:bg-[#059669] text-sm font-semibold text-white transition-colors cursor-pointer"
              >
                Confirm Preview Booking
              </button>
            </form>
          ) : (
            <div className="space-y-5 text-center">
              <div className="h-12 w-12 rounded-full bg-[#10B981]/15 text-[#059669] dark:text-[#10B981] flex items-center justify-center mx-auto">
                <CheckCircle2 className="h-7 w-7" />
              </div>
              <div>
                <h3 className="font-display text-xl font-bold text-gray-900 dark:text-white">
                  Ride Preview Ready
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">
                  {pickup} to {dropoff} · {option.name}
                </p>
              </div>

              <div className="p-5 rounded-xl bg-gray-50 dark:bg-[#111827] border border-gray-200 dark:border-gray-700">
                <p className="text-xs text-gray-500 dark:text-gray-400 mb-2 flex items-center justify-center gap-1.5">
                  <ShieldCheck className="h-4 w-4 text-[#10B981]" />
                  Your 4-digit verification PIN
                </p>
                <p className="font-mono text-4xl font-bold tracking-[0.25em] text-[#059669] dark:text-[#10B981] tabular-nums">
                  {bookedPin}
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
                  Estimated fare {formatZar(totalZar)} · Paying via {payment}
                </p>
              </div>

              <div className="flex items-center justify-center gap-4 text-xs text-gray-500 dark:text-gray-400">
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5 text-[#10B981]" />
                  ETA ~{estimate.etaMin} min
                </span>
                <span aria-hidden="true">·</span>
                <span>Demo booking (no charge made)</span>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  type="button"
                  onClick={() => setLinkCopied(true)}
                  className="flex-1 h-11 px-4 rounded-lg border border-gray-300 dark:border-gray-600 text-sm font-semibold inline-flex items-center justify-center gap-2 hover:border-[#10B981] cursor-pointer"
                >
                  <Share2 className="h-4 w-4" />
                  {linkCopied ? 'Share Link Ready' : 'Share Live Trip'}
                </button>
                <button
                  type="button"
                  onClick={() => setBookedPin(null)}
                  className="flex-1 h-11 px-4 rounded-lg bg-[#10B981] hover:bg-[#059669] text-sm font-semibold text-white cursor-pointer"
                >
                  Edit Ride
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

interface DriverPortalModalProps {
  isOpen: boolean;
  initialTab: 'signin' | 'register';
  onClose: () => void;
}

export function DriverPortalModal({
  isOpen,
  initialTab,
  onClose,
}: DriverPortalModalProps) {
  const [tab, setTab] = useState<'signin' | 'register'>(initialTab);
  const [vehicleClass, setVehicleClass] = useState<RideTypeId>('hatchback');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('Polokwane');
  const [hasPrdp, setHasPrdp] = useState(false);
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submittedMsg, setSubmittedMsg] = useState<string | null>(null);

  useModalEffects(isOpen, onClose);

  useEffect(() => {
    if (isOpen) {
      setTab(initialTab);
      setError(null);
      setSubmittedMsg(null);
    }
  }, [isOpen, initialTab]);

  if (!isOpen) return null;

  const selectedVehicleLabel =
    RIDE_OPTIONS.find((r) => r.id === vehicleClass)?.name ?? 'BayLine Hatchback';

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    if (tab === 'signin') {
      if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        setError('Please enter a valid driver email address.');
        return;
      }
      setSubmittedMsg(`One-time sign-in link preview sent to ${email.trim()}.`);
      return;
    }

    if (fullName.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (!/^(\+27|0)[6-8][0-9]{8}$/.test(phone.replace(/\s+/g, ''))) {
      setError('Please enter a valid South African mobile number (e.g. 082 555 0142).');
      return;
    }
    if (!hasPrdp) {
      setError('Please confirm that you hold or are renewing a valid PrDP.');
      return;
    }

    setSubmittedMsg(
      `Thanks, ${fullName.trim()}. Your ${selectedVehicleLabel} driver application for ${city} has been recorded in preview mode. Next step in onboarding: upload your SA ID, Driver’s License, PrDP, and vehicle disk.`
    );
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="driver-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-lg rounded-2xl bg-white dark:bg-[#1F2937] text-gray-900 dark:text-gray-100 border border-gray-200 dark:border-gray-700 shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
        <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between gap-4">
          <div>
            <h2 id="driver-modal-title" className="font-display text-lg font-bold text-gray-900 dark:text-white">
              BayLine Driver Portal
            </h2>
            <p className="text-xs text-gray-500 dark:text-gray-400">
              Hatchback, Sedan &amp; SUV 6-Seater drivers
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close driver portal dialog"
            className="h-9 w-9 inline-flex items-center justify-center rounded-lg text-gray-500 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-800 cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto space-y-5">
          <div className="grid grid-cols-2 gap-1 p-1 rounded-lg bg-gray-100 dark:bg-[#111827]">
            <button
              type="button"
              onClick={() => {
                setTab('signin');
                setError(null);
                setSubmittedMsg(null);
              }}
              className={`py-2 text-xs font-semibold rounded-md cursor-pointer transition-colors ${
                tab === 'signin'
                  ? 'bg-white dark:bg-[#1F2937] text-gray-900 dark:text-white shadow-xs'
                  : 'text-gray-600 dark:text-gray-400'
              }`}
            >
              Driver Sign In
            </button>
            <button
              type="button"
              onClick={() => {
                setTab('register');
                setError(null);
                setSubmittedMsg(null);
              }}
              className={`py-2 text-xs font-semibold rounded-md cursor-pointer transition-colors ${
                tab === 'register'
                  ? 'bg-white dark:bg-[#1F2937] text-[#059669] dark:text-[#10B981] shadow-xs'
                  : 'text-gray-600 dark:text-gray-400'
              }`}
            >
              Start Driving
            </button>
          </div>

          {submittedMsg ? (
            <div className="space-y-4 py-2 text-center">
              <div className="h-12 w-12 rounded-full bg-[#10B981]/15 text-[#059669] dark:text-[#10B981] flex items-center justify-center mx-auto">
                <CheckCircle2 className="h-7 w-7" />
              </div>
              <p className="text-sm text-gray-700 dark:text-gray-200 leading-relaxed">
                {submittedMsg}
              </p>
              <button
                type="button"
                onClick={onClose}
                className="h-11 px-6 rounded-lg bg-[#10B981] hover:bg-[#059669] text-sm font-semibold text-white cursor-pointer"
              >
                Done
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              {tab === 'signin' ? (
                <>
                  <div>
                    <label htmlFor="driver-email" className="block text-xs font-medium text-gray-600 dark:text-gray-300 mb-1">
                      Registered driver email
                    </label>
                    <input
                      id="driver-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@example.co.za"
                      className="w-full h-11 px-3 rounded-lg bg-gray-50 dark:bg-[#111827] border border-gray-200 dark:border-gray-700 text-sm focus:outline-none focus:ring-2 focus:ring-[#10B981]"
                    />
                  </div>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    New to BayLine? Switch to <strong className="font-semibold text-gray-700 dark:text-gray-200">Start Driving</strong> to submit your details and PrDP readiness.
                  </p>
                </>
              ) : (
                <>
                  <div>
                    <p className="text-xs font-medium text-gray-600 dark:text-gray-300 mb-1.5">
                      Vehicle class
                    </p>
                    <div className="grid grid-cols-3 gap-2">
                      {RIDE_OPTIONS.map((opt) => (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setVehicleClass(opt.id)}
                          className={`py-2.5 px-2 rounded-lg border text-xs font-semibold cursor-pointer whitespace-nowrap ${
                            vehicleClass === opt.id
                              ? 'border-[#10B981] bg-[#10B981]/10 text-[#059669] dark:text-[#10B981]'
                              : 'border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300'
                          }`}
                        >
                          {opt.shortName}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="driver-name" className="block text-xs font-medium text-gray-600 dark:text-gray-300 mb-1">
                      Full name (as on SA ID)
                    </label>
                    <input
                      id="driver-name"
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="e.g. Thabo Mokoena"
                      className="w-full h-11 px-3 rounded-lg bg-gray-50 dark:bg-[#111827] border border-gray-200 dark:border-gray-700 text-sm focus:outline-none focus:ring-2 focus:ring-[#10B981]"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label htmlFor="driver-phone" className="block text-xs font-medium text-gray-600 dark:text-gray-300 mb-1">
                        Mobile number
                      </label>
                      <input
                        id="driver-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="082 555 0142"
                        className="w-full h-11 px-3 rounded-lg bg-gray-50 dark:bg-[#111827] border border-gray-200 dark:border-gray-700 text-sm focus:outline-none focus:ring-2 focus:ring-[#10B981]"
                      />
                    </div>
                    <div>
                      <label htmlFor="driver-city" className="block text-xs font-medium text-gray-600 dark:text-gray-300 mb-1">
                        Operating area
                      </label>
                      <select
                        id="driver-city"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        className="w-full h-11 px-3 rounded-lg bg-gray-50 dark:bg-[#111827] border border-gray-200 dark:border-gray-700 text-sm focus:outline-none focus:ring-2 focus:ring-[#10B981]"
                      >
                        <option value="Polokwane">Polokwane</option>
                        <option value="Johannesburg">Johannesburg</option>
                        <option value="Soweto / Sandton / Midrand">Soweto / Sandton / Midrand</option>
                        <option value="Cape Town">Cape Town</option>
                        <option value="Khayelitsha / Bellville">Khayelitsha / Bellville</option>
                        <option value="Seshego">Seshego</option>
                        <option value="Mankweng / Turfloop">Mankweng / Turfloop</option>
                        <option value="Lebowakgomo">Lebowakgomo</option>
                        <option value="Pretoria / Tshwane">Pretoria / Tshwane</option>
                        <option value="Durban">Durban</option>
                        <option value="Gqeberha">Gqeberha</option>
                      </select>
                    </div>
                  </div>

                  <label className="flex items-start gap-2.5 text-xs text-gray-600 dark:text-gray-300 cursor-pointer pt-1">
                    <input
                      type="checkbox"
                      checked={hasPrdp}
                      onChange={(e) => setHasPrdp(e.target.checked)}
                      className="mt-0.5 h-4 w-4 accent-[#10B981]"
                    />
                    <span>
                      I hold a valid South African Driver’s License, an active PrDP (or renewal receipt), and a current vehicle license disk.
                    </span>
                  </label>
                </>
              )}

              {error && (
                <p role="alert" className="text-xs font-medium text-red-600 dark:text-red-400">
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="w-full h-12 rounded-lg bg-[#10B981] hover:bg-[#059669] text-sm font-semibold text-white transition-colors cursor-pointer"
              >
                {tab === 'signin' ? 'Send Sign-In Link' : 'Submit Driver Application'}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

interface LegalModalProps {
  doc: 'terms' | 'privacy' | null;
  onClose: () => void;
}

export function LegalModal({ doc, onClose }: LegalModalProps) {
  useModalEffects(doc !== null, onClose);

  if (!doc) return null;

  const isTerms = doc === 'terms';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-2xl rounded-2xl bg-white dark:bg-[#1F2937] text-gray-900 dark:text-gray-100 border border-gray-200 dark:border-gray-700 shadow-2xl overflow-hidden max-h-[85vh] flex flex-col">
        <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between gap-4">
          <h2 id="legal-modal-title" className="font-display text-lg font-bold text-gray-900 dark:text-white">
            {isTerms ? 'Terms of Service' : 'Privacy Policy (POPIA)'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close legal dialog"
            className="h-9 w-9 inline-flex items-center justify-center rounded-lg text-gray-500 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-800 cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto space-y-5 text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
          {isTerms ? (
            <>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                Effective 2026 · BayLine South Africa (Pty) Ltd
              </p>
              <div>
                <h3 className="font-display font-semibold text-gray-900 dark:text-white mb-1">
                  1. Scope of Service
                </h3>
                <p>
                  BayLine provides a digital platform connecting passengers with independent licensed drivers operating Hatchback, Sedan, and SUV 6-Seater vehicles across Polokwane, Johannesburg, Cape Town, and selected South African corridors.
                </p>
              </div>
              <div>
                <h3 className="font-display font-semibold text-gray-900 dark:text-white mb-1">
                  2. Fares &amp; Payments in ZAR
                </h3>
                <p>
                  Estimated fares displayed prior to confirmation are calculated in South African Rand (ZAR) based on route distance and selected vehicle class (Hatchback, Sedan, or SUV 6-Seater). Accepted methods include cash, bank cards, Instant EFT, and BayLine Wallet credit.
                </p>
              </div>
              <div>
                <h3 className="font-display font-semibold text-gray-900 dark:text-white mb-1">
                  3. Verification &amp; Passenger Safety
                </h3>
                <p>
                  Passengers must confirm the vehicle registration plate and provide the 4-digit ride verification PIN before boarding. Abuse of the 24/7 emergency panic feature or unsafe conduct toward drivers or fellow passengers may lead to account suspension.
                </p>
              </div>
              <div>
                <h3 className="font-display font-semibold text-gray-900 dark:text-white mb-1">
                  4. Driver Requirements
                </h3>
                <p>
                  Drivers must maintain valid South African Driver’s Licenses, active Professional Driving Permits (PrDP), roadworthy certificates, and current vehicle license disks for all registered Hatchback, Sedan, and SUV 6-Seater vehicles.
                </p>
              </div>
            </>
          ) : (
            <>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                Aligned with the Protection of Personal Information Act (POPIA) · South Africa
              </p>
              <div>
                <h3 className="font-display font-semibold text-gray-900 dark:text-white mb-1">
                  1. Information We Process
                </h3>
                <p>
                  We collect only the information needed to match trips safely: name, mobile number, pickup and drop-off coordinates, trip receipts, and — for drivers — identity, PrDP, licensing, and vehicle disk verification records.
                </p>
              </div>
              <div>
                <h3 className="font-display font-semibold text-gray-900 dark:text-white mb-1">
                  2. Live Location &amp; Trip Sharing
                </h3>
                <p>
                  GPS location is used to dispatch nearby vehicles, calculate accurate routes, support the emergency panic desk, and power live trip sharing links that you choose to send to family or friends. Share links expire automatically when your trip concludes.
                </p>
              </div>
              <div>
                <h3 className="font-display font-semibold text-gray-900 dark:text-white mb-1">
                  3. Security &amp; Retention
                </h3>
                <p>
                  Driver verification documents are stored with restricted access and encrypted in transit. We do not sell passenger or driver personal information to third-party advertisers.
                </p>
              </div>
              <div>
                <h3 className="font-display font-semibold text-gray-900 dark:text-white mb-1">
                  4. Your POPIA Rights
                </h3>
                <p>
                  You may request access to, correction of, or deletion of your personal data at any time by contacting our Information Officer at{' '}
                  <a
                    href="mailto:baylinesa.support@gmail.com"
                    className="font-mono text-[#059669] dark:text-[#10B981] hover:underline"
                  >
                    baylinesa.support@gmail.com
                  </a>.
                </p>
              </div>
            </>
          )}
        </div>

        <div className="px-6 py-4 border-t border-gray-200 dark:border-gray-700 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="h-10 px-5 rounded-lg bg-[#10B981] hover:bg-[#059669] text-sm font-semibold text-white cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
